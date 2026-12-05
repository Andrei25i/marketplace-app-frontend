import BackButton from "@/components/navigation/BackButton";
import useIsAdmin from "@/hooks/auth/useIsAdmin";
import { adsService } from "@/services/ads.service";
import { useAuthStore } from "@/store/useAuthStore";
import type { AdDetailsDTO, DeleteAdPayload } from "@/types/ads.type";
import { Group } from "@mantine/core";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdActionsMenu from "./AdActionsMenu";
import DeleteAdModal from "./DeleteAdModal";

type AdActionsProps = {
  ad: AdDetailsDTO;
};

const AdActions = ({ ad }: AdActionsProps) => {
  const user = useAuthStore((state) => state.user);
  const isAdmin = useIsAdmin();
  const navigate = useNavigate();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const isOwner = Boolean(user && String(ad.user.id) === String(user.id));
  const canDelete = isOwner || isAdmin;

  const handleEdit = () => {
    navigate(`/ads/${ad.id}/edit`);
  };

  const handleDelete = async (removal?: DeleteAdPayload) => {
    await adsService.delete(ad.id, removal);
    setIsDeleteModalOpen(false);
    navigate(-1);
  };

  return (
    <>
      <Group justify="space-between" align="center" mb="xl" wrap="nowrap">
        <BackButton mb={0} />

        {canDelete && (
          <AdActionsMenu
            canEdit={isOwner}
            isModeration={!isOwner}
            onEdit={handleEdit}
            onDelete={() => setIsDeleteModalOpen(true)}
          />
        )}
      </Group>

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
