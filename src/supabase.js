import {createClient} from '@supabase/supabase-js'

const supabaseUrl = 'https://onodsftdjzclaiednmfi.supabase.co'

const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9ub2RzZnRkanpjbGFpZWRubWZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU3NTY3NjMsImV4cCI6MjA3MTMzMjc2M30.lV-DCHr5G0NR11ofAmL3NgDEJf3ZVURi74Wlk2cUU3c'

console.log("Supabase URL:", supabaseUrl); // Debug
console.log("Supabase Key:", supabaseKey ? "Loaded ✅" : "Missing ❌");

const supabase = createClient(supabaseUrl,supabaseKey)

// const supabaseUrl = process.env.SUPABASE_URL

// const supabaseKey= process.env.SUPABASE_KEY

// const supabase = createClient(supabaseUrl,supabaseKey)

export default supabase