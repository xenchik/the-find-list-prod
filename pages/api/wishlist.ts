import { createClient } from '@supabase/supabase-js'
import { NextApiRequest, NextApiResponse } from 'next'

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!)


export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()

  const { item } = req.body
  const userId = req.headers['x-user-id'] as string
  if (!item || !userId) return res.status(400).json({ error: 'Missing data' })

  const { error } = await supabase.from('wishlist').insert({
    user_id: userId,
    item_id: item.id,
    title: item.title,
    image: item.image,
    price: item.price,
    currency: item.currency,
    brand: item.brand,
    url: item.url
  })

  if (error) return res.status(500).json({ error: error.message })
  res.status(200).json({ message: 'Saved' })
}