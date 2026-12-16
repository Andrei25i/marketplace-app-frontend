import RequestErrorAlert from "@/components/ui/feedback/RequestErrorAlert";
import useCurrentUserId from "@/hooks/auth/useCurrentUserId";
import usePublicUser from "@/hooks/auth/usePublicUser";
import { Center, Stack } from "@mantine/core";
import { useParams } from "react-router-dom";
import ProfileHeader from "./components/ProfileHeader";
import ProfileHeaderSkeleton from "./components/ProfileHeaderSkeleton";
import PublicProfileActions from "./components/PublicProfileActions";
import UserAdsSection from "./components/UserAdsSection";
import UserReviewsSection from "./components/UserReviewsSection";
import useIsAdmin from "@/hooks/auth/useIsAdmin";
import PublicProfileAdminMenu from "./components/PublicProfileAdminMenu";

const PublicUserProfile = () => {
  const { id } = useParams();
  const currentUserId = useCurrentUserId();
  const { user, isLoading, error, refetch } = usePublicUser(id);
  const isAdmin = useIsAdmin();

  if (!isLoading && (error || !user)) {
    return (
      <Center mih="60vh">
        <RequestErrorAlert
          title="Profil indisponibil"
          message={error || "Utilizatorul nu a fost găsit."}
          onRetry={refetch}
        />
      </Center>
    );
  }

  const isOwnProfile = currentUserId === id;
  const canDisable = isAdmin && !isOwnProfile && user?.role !== "admin";
  const reviewsTo = `/user/${id}/reviews`;

  return (
    <Stack gap="xl" pb="md">
      {user ? (
        <ProfileHeader
          user={user}
          rating={user.rating}
          reviewsTo={reviewsTo}
          menu={canDisable ? <PublicProfileAdminMenu user={user} /> : undefined}
          actions={
            isOwnProfile ? undefined : (
              <PublicProfileActions userId={String(user.id)} />
            )
          }
        />
      ) : (
        <ProfileHeaderSkeleton withActions />
      )}

      {id && <UserAdsSection userId={id} />}

      {id && (
        <UserReviewsSection
          userId={id}
          reviewsTo={reviewsTo}
          count={user?.rating.count}
        />
      )}
    </Stack>
  );
};

export default PublicUserProfile;
