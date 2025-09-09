import SignUp from "@/views/auth/SignUp";

export default function Page() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 min-h-dvh">
      <div className="hidden md:block md:col-span-1 lg:col-span-2"></div>
      <div className="col-span-1 p-12 flex items-center justify-center bg-primary-foreground text-primary">
        <SignUp />
      </div>
    </div>
  );
}
