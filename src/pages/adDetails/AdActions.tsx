import BackButton from "@/components/navigation/BackButton";
import useIsAdmin from "@/hooks/auth/useIsAdmin";
import { adsService } from "@/services/ads.service";
import { useAuthStore } from "@/store/useAuthStore";
import type { AdDetailsDTO, DeleteAdPayload } from "@/types/ads.type";
import { Alert, Group, Text } from "@mantine/core";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdActionsMenu from "./AdActionsMenu";
import DeleteAdModal from "./DeleteAdModal";
import { useQueryClient } from "@tanstack/react-query";
import { notifications } from "@mantine/notifications";
import { getErrorMessage } from "@/utils/getErrorMessage.util";
import { IconEyeOff } from "@tabler/icons-react";

type AdActionsProps = {
  ad: AdDetailsDTO;
};

const AdActions = ({ ad }: AdActionsProps) => {
  const user = useAuthStore((state) => state.user);
  const isAdmin = useIsAdmin();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isToggling, setIsToggling] = useState(false);

  const isOwner = Boolean(user && String(ad.user.id) === String(user.id));
  const canDelete = isOwner || isAdmin;
  const isActive = ad.deactivated_at === null;
  const showInactiveBanner = isOwner && !isActive;

  const handleEdit = () => {
    navigate(`/ads/${ad.id}/edit`);
  };

  const handleDelete = async (removal?: DeleteAdPayload) => {
    await adsService.delete(ad.id, removal);
    setIsDeleteModalOpen(false);
    navigate(-1);
  };

  const handleToggleActive = async () => {
    if (isToggling) return;
    setIsToggling(true);

    try {
      if (isActive) {
        await adsService.deactivate(ad.id);
      } else {
        await adsService.activate(ad.id);
      }

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["ad", ad.id] }),
        queryClient.invalidateQueries({ queryKey: ["ads"] }),
        queryClient.invalidateQueries({ queryKey: ["favorites"] }),
      ]);

      notifications.show(
        isActive
          ? {
              title: "Anunț dezactivat",
              message: "Anunțul nu mai este vizibil pentru ceilalți.",
              color: "gray",
            }
          : {
              title: "Anunț reactivat",
              message: "Anunțul este din nou vizibil pentru toată lumea.",
              color: "green",
            },
      );
    } catch (err) {
      notifications.show({
        title: "Eroare",
        message: getErrorMessage(err, "Anunțul nu a putut fi modificat."),
        color: "red",
      });
    } finally {
      setIsToggling(false);
    }
  };

  return (
    <>
      <Group
        justify="space-between"
        align="center"
        mb={showInactiveBanner ? "md" : "xl"}
        wrap="nowrap"
      >
        <BackButton mb={0} />

        {canDelete && (
          <AdActionsMenu
            canEdit={isOwner}
            isModeration={!isOwner}
            isActive={isActive}
            onEdit={handleEdit}
            onToggleActive={() => void handleToggleActive()}
            onDelete={() => setIsDeleteModalOpen(true)}
          />
        )}
      </Group>

      {showInactiveBanner && (
        <Alert
          color="yellow"
          variant="light"
          radius="md"
          mb="xl"
          icon={<IconEyeOff size={18} />}
          title="Anunț inactiv"
        >
          <Group justify="space-between" align="center" gap="sm" wrap="wrap">
            <Text size="sm">
              Anunțul nu este vizibil pentru ceilalți utilizatori. Reactivează-l
              când produsul este din nou disponibil.
            </Text>
          </Group>
        </Alert>
      )}

      <DeleteAdModal
        opened={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        isModeration={!isOwner}
      />
    </>
  );
};

export default AdActions;
