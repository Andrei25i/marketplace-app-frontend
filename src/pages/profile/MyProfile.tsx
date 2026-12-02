import useCurrentUserId from "@/hooks/auth/useCurrentUserId";
import usePublicUser from "@/hooks/auth/usePublicUser";
import { useAuthStore } from "@/store/useAuthStore";
import { Stack } from "@mantine/core";
import FavoriteAdsSection from "./components/FavoriteAdsSection";
import ProfileActions from "./components/ProfileActions";
import ProfileHeader from "./components/ProfileHeader";
import UserAdsSection from "./components/UserAdsSection";
import UserReviewsSection from "./components/UserReviewsSection";

const REVIEWS_TO = "/profile/reviews";

const MyProfile = () => {
  const user = useAuthStore((state) => state.user);
  const userId = useCurrentUserId();
  const { user: publicProfile } = usePublicUser(userId);

  if (!user || !userId) {
    return null;
  }

  return (
    <Stack gap="xl" pb={"md"}>
      <ProfileHeader
        user={user}
        showPrivateDetails
        menu={<ProfileActions />}
        rating={publicProfile?.rating}
        reviewsTo={REVIEWS_TO}
      />
      <UserAdsSection userId={userId} isOwner />
      <UserReviewsSection
        userId={userId}
        reviewsTo={REVIEWS_TO}
        count={publicProfile?.rating.count}
        isOwner
      />
      <FavoriteAdsSection />
    </Stack>
  );
};

export default MyProfile;
