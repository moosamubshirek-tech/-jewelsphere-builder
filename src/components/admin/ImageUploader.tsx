import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Upload, X, Loader2 } from "lucide-react";
import { toast } from "sonner";

type Props = {
  images: string[];
  onChange: (images: string[]) => void;
  bucket?: string;
};

export const ImageUploader = ({ images, onChange, bucket = "products" }: Props) => {
  const [uploading, setUploading] = useState(false);

  const handleFiles = async (files: FileList | null) => {
    if (!files || !files.length) return;
    setUploading(true);
    const uploaded: string[] = [];
    for (const file of Array.from(files)) {
      const ext = file.name.split(".").pop();
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage.from(bucket).upload(path, file, { cacheControl: "3600", upsert: false });
      if (error) { toast.error(`${file.name}: ${error.message}`); continue; }
      const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(path);
      uploaded.push(publicUrl);
    }
    if (uploaded.length) {
      onChange([...images, ...uploaded]);
      toast.success(`${uploaded.length} image${uploaded.length > 1 ? "s" : ""} uploaded`);
    }
    setUploading(false);
  };

  const remove = (idx: number) => onChange(images.filter((_, i) => i !== idx));

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-2">
        {images.map((url, i) => (
          <div key={i} className="relative group aspect-square bg-secondary border border-border">
            <img src={url} alt="" className="w-full h-full object-cover" />
            <button type="button" onClick={() => remove(i)} className="absolute top-1 right-1 bg-foreground/80 text-background rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
        <label className="aspect-square border-2 border-dashed border-border hover:border-primary cursor-pointer flex flex-col items-center justify-center text-xs text-muted-foreground hover:text-primary transition-smooth">
          {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Upload className="h-5 w-5 mb-1" /> Upload</>}
          <input type="file" accept="image/*" multiple className="hidden" disabled={uploading} onChange={e => { handleFiles(e.target.files); e.target.value = ""; }} />
        </label>
      </div>
      <p className="text-xs text-muted-foreground">Upload from your device. Drag the first image to set as cover (first image is shown as primary).</p>
    </div>
  );
};
