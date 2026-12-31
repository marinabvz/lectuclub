import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Sin variables de entorno, la web funciona en modo lectura con los datos
// del club incluidos en src/seedData.js (útil para previsualizar el diseño).
export const supabase = url && anonKey ? createClient(url, anonKey) : null;
export const isConnected = Boolean(supabase);
