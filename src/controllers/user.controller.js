import supabase from '../config/supabase.js';

export const signupUser = async (req, res) => {
  const { name, email, password } = req.body;

  
  if (!name || !email || !password) {
    return res.status(400).json({
      message: 'Name, email and password are required'
    });
  }


  const { data: existingUser } = await supabase
    .from('users')
    .select('id')
    .eq('email', email)
    .single();

  if (existingUser) {
    return res.status(409).json({
      message: 'Email already registered'
    });
  }

  
  const { error } = await supabase.from('users').insert([
    { name, email, password }
  ]);

  if (error) {
    return res.status(500).json({ message: error.message });
  }

  res.status(201).json({
    message: 'User registered successfully'
  });
};
