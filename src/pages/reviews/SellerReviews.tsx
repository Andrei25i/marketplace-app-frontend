import { useParams } from "react-router-dom";
import usePublicUser from "@/hooks/auth/usePublicUser";
import useReviewParams from "@/hooks/reviews/useReviewParams";
import useSellerReviews from "@/hooks/reviews/useSellerReviews";
import { Center, Group, Skeleton, Stack, Title } from "@mantine/core";
import RequestErrorAlert from "@/components/ui/feedback/RequestErrorAlert";
import BackButton from "@/components/navigation/BackButton";
import ReviewButton from "@/components/reviews/ReviewButton";
import RatingSummaryCard from "@/components/reviews/RatingSummaryCard";
import ReviewsToolbar from "@/components/reviews/ReviewsToolbar";
import ReviewsList from "@/components/reviews/ReviewsList";
import ReviewCard from "@/components/reviews/ReviewCard";

const SellerReviews = () => {
  const { id } = useParams<{ id: string }>();
  const { user, isLoading, error, refetch } = usePublicUser(id);
  const { params, setParams } = useReviewParams();
  const list = useSellerReviews(id, params);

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

  const sellerName = user ? `${user.first_name} ${user.last_name}` : "";

  const emptyMessage = params.rating
    ? `Nu există recenzii cu ${params.rating} ${params.rating === 1 ? "stea" : "stele"}. Încearcă alt filtru.`
    : "Acest utilizator nu a primit încă nicio recenzie.";

  return (
    <>
      <BackButton />

      <Stack gap="lg" pb={60}>
        <Group mt="md" justify="space-between" align="center" wrap="wrap">
          {user ? (
            <Title order={1} size="h3">
              Recenziile lui {sellerName}
            </Title>
          ) : (
            <Skeleton width={300} maw="100%" radius="sm">
              <Title order={1} size="h3">
                &nbsp;
              </Title>
            </Skeleton>
          )}

          {id && user && <ReviewButton sellerId={id} sellerName={sellerName} />}
        </Group>

        {user ? (
          <RatingSummaryCard
            rating={user.rating}
            selected={params.rating}
            onSelect={(rating) => setParams({ ...params, rating })}
          />
        ) : (
          <Skeleton height={180} radius="md" />
        )}

        <ReviewsToolbar value={params} onChange={setParams} />

        <ReviewsList
          list={list}
          renderReview={(review) => (
            <ReviewCard review={review} user={review.reviewer} />
          )}
          emptyTitle="Nicio recenzie"
          emptyMessage={emptyMessage}
        />
      </Stack>
    </>
  );
};

export default SellerReviews;
