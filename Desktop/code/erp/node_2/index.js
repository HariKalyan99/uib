import dotenv from "dotenv"
dotenv.config();
import express from "express";
import cors from "cors"
import { createClient } from "@supabase/supabase-js/dist/index.cjs";


const app = express();
app.use(cors());
app.use(express.json());

export const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

const supabaseAuth = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);
app.post("/register", async(req, res) => {
    const {email, password} = req.body;
    const {data, error} = await supabase.auth.admin.createUser({
        email, password, email_confirm: true
    });

    if(error) return res.status(400).json(error)

    return res.status(200).json(data)
})

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabaseAuth.auth.signInWithPassword({
    email,
    password
  });

  if (error) return res.status(400).json(error);

  return res.status(200).json(data)
});


app.use(async (req, res, next) => {
    if(!req.headers.authorization) {
        return res.status(401).json({error: "No token"});
    }

    const token = req.headers.authorization.split(" ")[1];

    const {data, error} = await supabaseAuth.auth.getUser(token);

    if(error) return res.status(401).json({error: "Invalid token"});

    req.user = data.user;
    next();
})


app.post("/posts", async (req, res) => {
  const { title, content } = req.body;

  const { error } = await supabase
    .from("posts")
    .insert([
      {
        title,
        content,
        user_id: req.user.id
      }
    ]);

  if (error) return res.status(400).json(error);

  // Fetch only this user's posts
  const { data, error: fetchError } = await supabase
    .from("posts")
    .select("*")
    .eq("user_id", req.user.id);

  if (fetchError) return res.status(400).json(fetchError);

  res.status(200).json(data);
});

app.listen(8081, () => {
    console.log(`Server running on port ${8081}`)
})
