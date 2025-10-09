"use client";

import React from "react";
import Dropzone from "react-dropzone";

const Page = () => {
  return (
    <div>
      <Dropzone onDrop={(acceptedFiles) => console.log(acceptedFiles)}>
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
