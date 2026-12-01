import useAuth from "@auth/useAuth";
import { Outlet } from "react-router-dom";
import { Button } from "@components/atoms/Button";
import { Footer } from "@components/Footer";
import { Navbar } from "@components/Navbar";
import { Loading } from "@components/Loading";
import { SignInWithGoogleButton } from "@components/SignInWithGoogleButton";
import { ToastProvider } from "@contexts/ToastContext";
import { ConfirmDialog } from "@components/ConfirmDialog";
import { useAuthorization } from "@auth/useAuthorization";
import * as S from "./Layout.styled";

export function Layout() {
  const { user, loading, signInWithGoogle, signOut, confirmLogoutModal, handleConfirmLogout } = useAuth();
  const { isAuthorized: userIsAuthorized, isChecking, error: authorizationError } = useAuthorization(user);

  if (loading || isChecking) {
    return <Loading />;
  }

  return (
    <ToastProvider>
      {user ? (
        userIsAuthorized ? (
          <S.LayoutContainer>
            <Navbar />
            <S.MainContent>
              <Outlet />
            </S.MainContent>
            <Footer />
          </S.LayoutContainer>
        ) : (
          <S.UnauthorizedContainer>
            <S.UnauthorizedTitle>
              {authorizationError
                ? "Não foi possível verificar o seu acesso. Confira a conexão e recarregue a página."
                : "Você não tem permissão para acessar esta página"}
            </S.UnauthorizedTitle>
            <Button onClick={async () => await signOut()}>Sair</Button>
          </S.UnauthorizedContainer>
        )
      ) : (
        <S.LoginContainer>
          <S.LoginTitle>Faça o login para acessar esta página</S.LoginTitle>
          <SignInWithGoogleButton
            handleClick={async () => {
              try {
                await signInWithGoogle();
              } catch (err) {
                console.error(err);
              }
            }}
          />
        </S.LoginContainer>
      )}
      <ConfirmDialog
        isOpen={confirmLogoutModal.isOpen}
        onCancel={confirmLogoutModal.close}
        onConfirm={handleConfirmLogout}
        title="Confirmar Saída"
        message="Tem certeza que deseja sair?"
        variant="warning"
      />
    </ToastProvider>
  );
}

export default Layout;
