import { render } from "preact";
import "./tailwind.css";

export function App() {
  return <div class="h-full w-full bg-linear-to-b from-(--clr-000) to-(--clr-010) from-[50%] flex justify-center items-center">
    <div class="h-[60%] w-[60%] p-[10px] rounded-(--theme-border-r)">
        <h1>
            Nothing here yet.
        </h1>
        <p class="text-xl mt-[10px]">
            Check back later.
        </p>
    </div>
  </div>;
}

render(<App />, document.getElementById("app")!);
