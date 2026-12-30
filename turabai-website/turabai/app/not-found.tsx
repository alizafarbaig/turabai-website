import Link from "next/link";
export default function NotFound() {
  return <div className="wrap py-24"><h1 className="h1">This page is lost in the dunes</h1><p className="my-4 text-mute">The link may be old or mistyped.</p><Link className="btn" href="/">Back to home</Link></div>;
}
