'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function UploadCoverImage() {
    const [file, setFile] = useState<File | null>(null);
    const [url, setUrl] = useState("");

    async function upload() {
        if (!file) return;
        const { data, error } = await supabase.storage
            .from('blog-images')
            .upload(`covers/${file.name}`, file, { upsert: true });

        if (error) {
            console.error(error.message);
            return;
        }

        const publicUrl = supabase.storage
            .from('blog-images')
            .getPublicUrl(data?.path!).data.publicUrl;

        setUrl(publicUrl);
    }

    return (
        <div className="max-w-md mx-auto p-4">
            <h1 className="text-xl font-bold mb-4">Upload Cover Image</h1>
            <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
            <button onClick={upload} className="mt-4 bg-black text-white px-4 py-2 rounded">
                Upload
            </button>
            {url && <p className="mt-2 break-all">✅ Uploaded URL: {url}</p>}
        </div>
    );
}
