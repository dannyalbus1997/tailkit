import React from "react";

export interface FileViewerProps {
  /** URL to render inside the iframe (already resolved to a viewer URL). */
  fileUrl: string;
  /** Accepted for API compatibility (e.g. to pick a viewer strategy). */
  fileType?: string;
}

export const FileViewer = ({ fileUrl }: FileViewerProps) => {
  const viewerUrl = fileUrl;

  return (
    <iframe
      src={viewerUrl}
      title="file-viewer"
      className="h-[600px] w-full border-none"
    />
  );
};

export default FileViewer;
