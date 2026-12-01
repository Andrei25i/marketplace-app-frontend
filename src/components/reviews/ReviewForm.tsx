import { useFormErrors } from "@/hooks/forms/useFormErrors";
import {
  buildUpdatePayload,
  RATING_LABELS,
  REVIEW_COMMENT_MAX_LENGTH,
} from "@/utils/review.util";
import {
  Alert,
  Button,
  Group,
  Rating,
  Stack,
  Text,
  Textarea,
} from "@mantine/core";
import { IconAlertCircle } from "@tabler/icons-react";
import { useState } from "react";

const FIELDS = ["rating", "comment"] as const;

export type ReviewFormValues = {
  rating: number;
  comment: string;
};

type ReviewFormProps = {
  initial: { rating: number; comment: string | null } | null;
  isSubmitting: boolean;
  onSubmit: (values: ReviewFormValues) => Promise<void>;
  onCancel: () => void;
};

const ReviewForm = ({
  initial,
  isSubmitting,
  onSubmit,
  onCancel,
}: ReviewFormProps) => {
  const [rating, setRating] = useState(initial?.rating ?? 0);
  const [comment, setComment] = useState(initial?.comment ?? "");

  const {
    formRef,
    fieldErrors,
    generalError,
    resetErrors,
    handleRequestError,
    bindField,
  } = useFormErrors(FIELDS);
  const changeRating = bindField(setRating, "rating");
  const changeComment = bindField(setComment, "comment");

  const hasChanges =
    !initial ||
    Object.keys(buildUpdatePayload(initial, { rating, comment })).length > 0;
  const canSubmit = rating > 0 && hasChanges;

  const handleSubmit = async () => {
    if (!canSubmit || isSubmitting) return;
    resetErrors();

    try {
      await onSubmit({ rating, comment });
    } catch (err) {
      handleRequestError(
        err,
        "Recenzia nu a putut fi salvată. Încearcă din nou.",
      );
    }
  };

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void handleSubmit();
      }}
    >
      <Stack gap="md" pt="md">
        <Stack gap={6}>
          <Text fw={700} size="xs" c="dimmed" tt="uppercase">
            Nota
          </Text>

          <Group gap="sm">
            <Rating
              value={rating}
              onChange={changeRating}
              readOnly={isSubmitting}
              size="xl"
              color="primary.6"
              getSymbolLabel={(value) => `${value} din 5 stele`}
            />
            <Text size="sm" c="dimmed">
              {RATING_LABELS[rating] ?? "Alege o notă"}
            </Text>
          </Group>

          {fieldErrors.rating && (
            <Text size="xs" c="red" data-form-error>
              {fieldErrors.rating}
            </Text>
          )}
        </Stack>

        <Textarea
          label="Comentariu (opțional)"
          placeholder="Cum a fost experiența cu acest vânzător?"
          value={comment}
          onChange={(event) => changeComment(event.currentTarget.value)}
          maxLength={REVIEW_COMMENT_MAX_LENGTH}
          disabled={isSubmitting}
          autosize
          minRows={4}
          maxRows={8}
          error={fieldErrors.comment}
        />

        <Text size="xs" c="dimmed" ta="right">
          {comment.length}/{REVIEW_COMMENT_MAX_LENGTH}
        </Text>

        {generalError && (
          <Alert
            color="red"
            icon={<IconAlertCircle size={18} />}
            title="Recenzia nu a fost salvată"
            data-form-error
          >
            {generalError}
          </Alert>
        )}

        <Group justify="flex-end" gap="sm">
          <Button
            type="button"
            variant="default"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Anulează
          </Button>
          <Button type="submit" loading={isSubmitting} disabled={!canSubmit}>
            {initial ? "Salvează" : "Trimite recenzia"}
          </Button>
        </Group>
      </Stack>
    </form>
  );
};

export default ReviewForm;
