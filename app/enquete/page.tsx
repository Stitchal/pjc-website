import type { Metadata } from "next";
import { redirect } from "next/navigation";

const SURVEY_URL = "https://enquetepjc.netlify.app";

export const metadata: Metadata = {
  title: "Enquête",
  description: "Redirection vers l'enquête de Palm Junior Conseil.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function EnquetePage() {
  redirect(SURVEY_URL);
}
