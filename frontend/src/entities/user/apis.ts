import axios from "axios";
import type { UserType } from "./types";

export const apiUploadFile = async (file: File): Promise<UserType[]> => {
  const formData = new FormData();
  formData.append("file", file);

  const { data } = await axios.post(
    "http://localhost:8080/api/excel/upload",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } },
  );
  return data;
};

export const apiDownloadTemplate = async (): Promise<Blob> => {
  const { data } = await axios.get("http://localhost:8080/api/excel/download", {
    responseType: "blob",
  });
  return data;
};

export const apiExportFile = async (data: UserType[]): Promise<Blob> => {
  const { data: blobData } = await axios.post(
    "http://localhost:8080/api/excel/export",
    data,
    {
      responseType: "blob",
    },
  );
  return blobData;
};
