import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import ImgFaysoLogo from "~/media/fayso-logo.svg?jsx";

export default component$(() => {
  return (
    <div class="flex items-center justify-center min-h-screen container">
      <div>
        <ImgFaysoLogo class="w-full" />
        <h1>Hi 👋</h1>
        <div class="text-3xl">
          Can't wait to show you what we are cooking...
          <br />
          But please wait we are still working on our landing page
        </div>
      </div>
    </div>
  );
});

export const head: DocumentHead = {
  title: "Welcome to FaySo",
  meta: [
    {
      name: "description",
      content: "FaySo Labs",
    },
  ],
};
