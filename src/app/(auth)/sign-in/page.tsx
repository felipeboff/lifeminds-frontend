import SignIn from "@/views/auth/SignIn";

export default function Page() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 2xl:grid-cols-7 min-h-dvh">
      <div className="hidden md:block md:col-span-1 lg:col-span-2 xl:col-span-4 2xl:col-span-5"></div>
      <div className="col-span-1 xl:col-span-2 2xl:col-span-2 p-12 flex items-center justify-center bg-primary-foreground text-primary">
        <SignIn />
      </div>
    </div>
  );
}
