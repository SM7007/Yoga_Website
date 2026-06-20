import type { Metadata } from "next";
import SuccessClient from "./SuccessClient";

export const metadata: Metadata = {
  title: "Success | Your Guide is Ready",
  description: "Your payment was successful and your guide is ready to download.",
};

export default function SuccessPage() {
  return <SuccessClient />;
}
