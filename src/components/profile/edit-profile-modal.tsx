"use client";

import * as React from "react";
import { useState, useRef, useCallback } from "react";
import {
  Camera,
  Loader2,
  Pencil,
  X,
  Upload,
  User,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { updateProfile } from "@/lib/actions/user";

interface EditProfileModalProps {
  user: {
    id: string;
    name: string | null;
    email: string;
    image: string | null;
  };
}

export function EditProfileModal({ user }: EditProfileModalProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(user.name || "");
  const [imagePreview, setImagePreview] = useState<string | null>(user.image);
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(
    (selectedFile: File) => {
      if (!selectedFile.type.startsWith("image/")) {
        setError("Please select an image file");
        return;
      }
      if (selectedFile.size > 5 * 1024 * 1024) {
        setError("Image must be less than 5MB");
        return;
      }
      setFile(selectedFile);
      setImagePreview(URL.createObjectURL(selectedFile));
      setError("");
    },
    [],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile) {
        handleFileChange(droppedFile);
      }
    },
    [handleFileChange],
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const removeImage = useCallback(() => {
    setFile(null);
    setImagePreview(user.image);
    setError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [user.image]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      let imageUrl = user.image || undefined;

      // Upload file if changed
      if (file) {
        const formData = new FormData();
        formData.append("file", file);

        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (!uploadRes.ok) {
          const data = await uploadRes.json();
          throw new Error(data.error || "Failed to upload image");
        }

        const data = await uploadRes.json();
        imageUrl = data.url;
      }

      // Update profile
      const res = await updateProfile({
        name,
        image: imageUrl,
      });

      if (!res.success) {
        throw new Error(res.error || "Failed to update profile");
      }

      setOpen(false);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="outline" size="sm" className="gap-2 rounded-full" />
        }
      >
        <Pencil className="size-4" />
        Edit Profile
      </DialogTrigger>
      <DialogContent className="sm:max-w-[460px] p-0 overflow-hidden">
        {/* Header Banner */}
        <div className="relative h-24 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent">
          <div className="absolute inset-0 bg-gradient-to-t from-popover/80 to-transparent" />
        </div>

        {/* Content */}
        <div className="px-6 pb-6 -mt-12">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-xl">Edit Profile</DialogTitle>
            <DialogDescription>
              Update your display name and avatar
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Avatar Upload */}
            <div className="flex flex-col items-center gap-3">
              <div
                className={`relative group cursor-pointer ${isDragging ? "scale-105" : ""} transition-transform`}
                onClick={() => fileInputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
              >
                <Avatar className="size-28 ring-4 ring-popover shadow-lg">
                  <AvatarImage
                    src={imagePreview || undefined}
                    alt="Avatar Preview"
                  />
                  <AvatarFallback className="text-3xl font-bold bg-muted text-muted-foreground">
                    {name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                {/* Overlay */}
                <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="size-6 text-white" />
                </div>

                {/* Remove button */}
                {file && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeImage();
                    }}
                    className="absolute -top-1 -right-1 grid size-6 place-items-center rounded-full bg-destructive text-destructive-foreground shadow-md hover:bg-destructive/90 transition-colors"
                  >
                    <X className="size-3" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Upload className="size-3" />
                <span>
                  {file ? "Click to change" : "Click or drag to upload"} • Max
                  5MB
                </span>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const selectedFile = e.target.files?.[0];
                  if (selectedFile) {
                    handleFileChange(selectedFile);
                  }
                }}
              />
            </div>

            {/* Name Field */}
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <User className="size-4 text-muted-foreground" />
                Display Name
              </label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your display name"
                required
                className="h-11"
              />
              <p className="text-xs text-muted-foreground">
                This is how others will see you on DevNexus
              </p>
            </div>

            {/* Email (Read Only) */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                <span className="text-muted-foreground">@</span>
                Email
              </label>
              <Input
                value={user.email}
                disabled
                className="h-11 bg-muted/50"
              />
              <p className="text-xs text-muted-foreground">
                Email cannot be changed
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-lg bg-destructive/10 p-3 text-sm font-medium text-destructive">
                {error}
              </div>
            )}

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={isLoading}
                className="rounded-full"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading || !name.trim()}
                className="rounded-full gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
