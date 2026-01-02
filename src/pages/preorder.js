import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import galleryStyles from "@/styles/Gallery.module.css";
import Layout from "../../components/Layout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Preorder() {
  return (
    <>

      <Layout>

      <div>

      <p className="subTitle">To pre-order, call 1-800-555-1212</p>
        <Link className="navLink" href="/">
          Back to home page
        </Link>
        {/* template starts */}

        <div>
          <Image
            priority
            src="/images/preorder.jpg"
            width={640}
            height={425}
            alt="solitude"
          />
        </div>


        {/* template ends */}

        <Link className="navLink" href="/">
          Back to home page
        </Link>
      </div>



    </Layout>
    </>
  );
}
