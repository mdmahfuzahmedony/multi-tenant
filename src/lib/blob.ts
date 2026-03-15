import {put ,del} from "@vercel/blob"
export async function uploadToBlob(
  file: File,
  organizationId: string,
  userId: string,
): Promise<{ url: string; pathname: string }> {
  try {
    // ফাইলনেম থেকে স্পেস সরিয়ে হাইফেন দেওয়া এবং টাইমস্ট্যাম্প যোগ করা
    const filename = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
    
    // অর্গানাইজেশন এবং ইউজার অনুযায়ী ফোল্ডার স্ট্রাকচার তৈরি করা
    const pathname = `org-${organizationId}/user-${userId}/${filename}`;

    const blob = await put(pathname, file, {
      access: "public",
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });

    return {
      url: blob.url,
      pathname: blob.pathname,
    };
  } catch (error) {
    console.error("Blob upload error:", error);
    throw new Error("Failed to upload file to storage.");
  }
}

export async function deleteFromBlob(url: string): Promise<void> {
  try {
    await del(url, {
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });
  } catch (error) {
    console.error("Blob delete error:", error);
    // Updated error message to match the action
    throw new Error("Failed to delete file from storage.");
  }
}