import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormControl, FormField, FormItem } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { TwoFactorValues } from "@/lib/validations/security";
import { Shield, Smartphone } from "lucide-react";
import { Control } from "react-hook-form";

interface TwoFactorAuthProps {
  control: Control<TwoFactorValues>;
  isEnabled?: boolean;
  onSetup?: () => void;
  onDisable?: () => void;
}

export function TwoFactorAuth({ 
  control, 
  isEnabled = false, 
  onSetup, 
  onDisable 
}: TwoFactorAuthProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Two-Factor Authentication
            </CardTitle>
            <CardDescription>
              Add an extra layer of security to your account using an authenticator app.
            </CardDescription>
          </div>
          <Badge variant={isEnabled ? "default" : "secondary"}>
            {isEnabled ? "Enabled" : "Disabled"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div className="flex items-center gap-3">
            <Smartphone className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="font-medium">Authenticator App</p>
              <p className="text-sm text-muted-foreground">
                Use an authenticator app to get two-factor authentication codes when prompted.
              </p>
            </div>
          </div>
          <FormField
            control={control}
            name="enableTwoFactor"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        {!isEnabled ? (
          <div className="flex flex-col gap-2 p-4 bg-muted/50 rounded-lg">
            <p className="text-sm font-medium">Setup Two-Factor Authentication</p>
            <p className="text-sm text-muted-foreground">
              Two-factor authentication is not enabled yet. Keep your account secure by enabling 2FA via an authenticator app.
            </p>
            <Button variant="outline" className="w-fit mt-2" onClick={onSetup}>
              Setup Two-Factor Authentication
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-2 p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
            <p className="text-sm font-medium text-green-800 dark:text-green-200">
              Two-Factor Authentication Enabled
            </p>
            <p className="text-sm text-green-600 dark:text-green-300">
              Your account is secured with two-factor authentication.
            </p>
            <Button variant="outline" size="sm" className="w-fit mt-2" onClick={onDisable}>
              Disable Two-Factor Authentication
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}