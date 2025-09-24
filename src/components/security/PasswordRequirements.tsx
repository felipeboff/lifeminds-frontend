import { Check, X } from "lucide-react";

interface PasswordRequirement {
  text: string;
  isValid: boolean;
}

interface PasswordRequirementsProps {
  password: string;
}

export function PasswordRequirements({ password }: PasswordRequirementsProps) {
  const requirements: PasswordRequirement[] = [
    {
      text: "Minimum 8 characters long - the more, the better",
      isValid: password.length >= 8,
    },
    {
      text: "At least one lowercase & one uppercase character",
      isValid: /[a-z]/.test(password) && /[A-Z]/.test(password),
    },
    {
      text: "At least one number, symbol, or whitespace character",
      isValid: /[0-9\W]/.test(password),
    },
  ];

  return (
    <div className="space-y-2">
      <h4 className="text-sm font-medium text-muted-foreground">Password Requirements:</h4>
      <ul className="space-y-2">
        {requirements.map((requirement, index) => (
          <li key={index} className="flex items-center gap-2 text-sm">
            {requirement.isValid ? (
              <Check className="h-4 w-4 text-green-600" />
            ) : (
              <X className="h-4 w-4 text-muted-foreground" />
            )}
            <span className={requirement.isValid ? "text-green-700" : "text-muted-foreground"}>
              {requirement.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}