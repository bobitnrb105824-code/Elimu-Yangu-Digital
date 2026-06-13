import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://aqhhuyizqsmfkarbydhx.supabase.co'
const supabaseKey = 'sb_publishable_oiCx1Sa53p26N9ug4K1Igw_GJtqik3H'

export const supabase = createClient(supabaseUrl, supabaseKey)

// Login with Email
async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
    })
    return { data, error }
}

// Sign Up (Auto-creates profile via trigger)
async function signUp(email, password, username, role) {
    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                username: username,
                role: role, // 'student', 'mentor', 'parent', 'admin'
            }
        }
    })
    return { data, error }
}