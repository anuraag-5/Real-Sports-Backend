"use client";

import Dropzone from "react-dropzone";
import { toast } from "sonner"
import { uploadFilesBulk } from "@/lib/appwriteHelpers";

const Page = () => {

  const uploadImages = async (files: File[]) => {
    const { success } = await uploadFilesBulk(files);
    if(success) {
      toast("Files Uploaded successfully")
    } else {
      toast("Internal server error")
    }
  }

  return (
    <div>
      <Dropzone onDrop={(acceptedFiles: File[]) => uploadImages(acceptedFiles)}>
        {({ getRootProps, getInputProps }) => (
          <section>
            <div {...getRootProps()}>
              <input {...getInputProps()} />
              <p>Drag &apos;n&apos; drop images over here, or click to select files</p>
            </div>
          </section>
        )}
      </Dropzone>{" "}
    </div>
  );
};

export default Page;
