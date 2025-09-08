import SignIn from "@/views/auth/SignIn";
import { Grid, GridItem } from "@/components/ui/layout";

export default function Page() {
  return (
    <Grid cols="grid-cols-3" className="min-h-dvh">
      <GridItem colSpan={2}></GridItem>
      <GridItem
        colSpan={1}
        className="p-12 justify-center bg-primary-foreground text-primary"
      >
        <SignIn />
      </GridItem>
    </Grid>
  );
}
