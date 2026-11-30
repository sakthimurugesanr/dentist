import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <section className="not-found">
      <span>404 · A LITTLE OFF TRACK</span>
      <h1>Let’s find your way back.</h1>
      <p>This page could not be found. Your next step is just a click away.</p>
      <Button href="/">Back to RM Dental Care</Button>
    </section>
  );
}
