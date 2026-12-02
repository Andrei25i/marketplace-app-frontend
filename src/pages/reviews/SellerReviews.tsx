import BackButton from "@/components/navigation/BackButton";
import ReceivedReviews from "@/components/reviews/ReceivedReviews";
import ReviewButton from "@/components/reviews/ReviewButton";
import RequestErrorAlert from "@/components/ui/feedback/RequestErrorAlert";
import usePublicUser from "@/hooks/auth/usePublicUser";
import useReviewParams from "@/hooks/reviews/useReviewParams";
import { Center, Group, Skeleton, Stack, Title } from "@mantine/core";
import { useParams } from "react-router-dom";

const SellerReviews = () => {
  const { id } = useParams<{ id: string }>();
  const { user, isLoading, error, refetch } = usePublicUser(id);
  const { params, setParams } = useReviewParams();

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

        {id && (
          <ReceivedReviews
            sellerId={id}
            rating={user?.rating ?? null}
            params={params}
            onParamsChange={setParams}
            emptyMessage="Acest utilizator nu a primit încă nicio recenzie."
          />
        )}
      </Stack>
    </>
  );
};

export default SellerReviews;
