'use server'

import { cookies } from "next/headers"; 
import { createClient } from "@/utils/supabase/server";
import { parseStringify } from "../utils";

export const signUp = async (userData: any) => {
  try {
    const supabase = await createClient();
    const { email, password, firstName, lastName, address, city } = userData;

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
          address,
          city,
        }
      }
    });

    if (authError) throw authError;

    if (authData.user) {
      // Insert to profile table with retry logic for replication/latency delay
      let insertAttempts = 0;
      let dbError: any = null;
      while (insertAttempts < 5) {
        const { error } = await supabase.from('users').upsert({
          id: authData.user.id,
          first_name: firstName,
          last_name: lastName,
          address,
          city,
          email,
        });
        
        if (!error) {
          dbError = null;
          break;
        }
        
        dbError = error;
        // If it's not a foreign key violation (23503), it's a real schema error - don't retry
        if (error.code !== '23503') {
          break;
        }
        
        insertAttempts++;
        console.warn(`Profile insert foreign key delay. Retrying attempt ${insertAttempts}/5 in 500ms...`);
        await new Promise(resolve => setTimeout(resolve, 500));
      }
      
      if (dbError) {
        console.error("Profile insert failed after retries:", dbError);
        throw dbError;
      }
    }

    return parseStringify(authData);
  } catch (error: any) {
    console.error('Error during sign up:', error);
    return { error: error.message || "Failed to sign up" };
  }
};

export const signIn = async ({ email, password }: signInProps) => {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return parseStringify(data);
  } catch (error: any) {
    console.error('Error during sign in:', error);
    return { error: error.message || "Failed to sign in" };
  }
}

export async function getLoggedInUser() {
  try {
    const supabase = await createClient();
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) return null;

    // Fetch details from the public.users table
    const { data: profile } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    const loggedInUser = {
      $id: user.id,
      id: user.id,
      userId: user.id,
      email: user.email!,
      firstName: profile?.first_name || user.user_metadata?.first_name || "",
      lastName: profile?.last_name || user.user_metadata?.last_name || "",
      address1: profile?.address || user.user_metadata?.address || "",
      city: profile?.city || user.user_metadata?.city || "",
      state: "",
      postalCode: "",
      dateOfBirth: "",
      ssn: "",
      dwollaCustomerUrl: "",
      dwollaCustomerId: "",
    };

    return parseStringify(loggedInUser);
  } catch (error) {
    console.log('No logged in user found:', error);
    return null;
  }
}

export async function logout() {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
    return true;
  } catch (error) {
    console.error("Logout error:", error);
    return null;
  }
}