const express = require('express')
const cors = require('cors')
const { createClient } = require('@supabase/supabase-js')
const routes = require('./routes/noteroute')

require('dotenv').config();

const app = express();
const port = process.env.PORT || 5001;

// Supabase configuration
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

let supabase;
if (supabaseUrl && supabaseKey) {
    supabase = createClient(supabaseUrl, supabaseKey);
} else {
    console.warn("WARNING: SUPABASE_URL or SUPABASE_KEY is missing from .env. Database operations will fail.");
    supabase = null;
}

// Export supabase client for use in controllers
app.set('supabase', supabase);

app.use(express.json())
app.use(cors())

app.use(routes)
app.listen(port, () => console.log(`Listening on port ${port}`))



