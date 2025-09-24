import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface ProfileAvatarProps {
  userImage?: string | null;
  userName?: string | null;
  onUploadPhoto?: () => void;
  onResetPhoto?: () => void;
}

export function ProfileAvatar({ 
  userImage, 
  userName, 
  onUploadPhoto, 
  onResetPhoto 
}: ProfileAvatarProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Foto do Perfil</CardTitle>
        <CardDescription>Sua imagem de perfil</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-start gap-6">
          <Avatar className="h-24 w-24 rounded-lg">
            <AvatarImage src={userImage ?? ""} alt={userName ?? ""} />
            <AvatarFallback className="rounded-lg text-lg">
              {userName?.charAt(0)?.toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex flex-col gap-3">
            <div className="flex gap-3">
              <Button 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={onUploadPhoto}
                type="button"
              >
                Substituir foto
              </Button>
              <Button 
                variant="outline"
                onClick={onResetPhoto}
                type="button"
              >
                Cancelar
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Permitido JPG, GIF ou PNG. Tamanho máximo de 1MB
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}