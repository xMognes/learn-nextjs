"use client";

import { useActionState } from "react";

import { PageData } from "../../_lib/website/contents/definitions";
import { upsertContentAction } from "../../_lib/website/contents/actions";
import { imageMimeTypes } from "../../_lib/file-system/definitions";

import type { PageType } from "../../_lib/website/contents/schema";

export default function PageForm({
  page,
  alias,
}: {
  page: PageData | null;
  alias: PageType;
}) {
  const [state, formAction, isPending] = useActionState(
    upsertContentAction,
    undefined,
  );

  return (
    <form action={formAction}>
      {state?.errors?.message && <p>{state.errors.message}</p>}
      <div className="flex flex-col mb-2">
        <label htmlFor="title">Title</label>
        <input
          className="form-input"
          type="text"
          defaultValue={page?.title}
          id="title"
          name="title"
        />

        {state?.errors?.nested?.title && <p>{state.errors.nested.title[0]}</p>}
      </div>
      <div className="flex flex-col mb-2">
        <label htmlFor="text">Text</label>
        <textarea
          className="form-input"
          name="text"
          defaultValue={page?.text}
          id="text"
        ></textarea>
        {state?.errors?.nested?.text && <p>{state.errors.nested.text[0]}</p>}
      </div>
      <div className="flex flex-col">
        <label htmlFor="image">Image</label>
        <input
          className="form-input"
          type="file"
          name="image"
          id="image"
          accept={imageMimeTypes.join(",")}
        />
        {state?.errors?.nested?.image && <p>{state.errors.nested.image[0]}</p>}
      </div>
      <input type="hidden" name="page" value={alias} />
      <button
        className="block ml-auto mt-3 form-button"
        type="submit"
        disabled={isPending}
      >
        Save
      </button>
    </form>
  );
}
