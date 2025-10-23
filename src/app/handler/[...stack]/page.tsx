import { StackHandler } from "@stackframe/stack";
import { stackServerApp } from "@/stack/server";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function Handler(props:any) {
  return (
    <StackHandler
      fullPage
      app={stackServerApp}
      routeProps={props}
      params={{ stack: Array.isArray(props) ? props : [] }}
    />
  );
}