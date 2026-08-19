// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Generations extends APIResource {
  /**
   * Submit an image or video generation job. Returns immediately with an opaque job
   * ID to poll via GET /generations/{id}.
   *
   * @example
   * ```ts
   * const generation = await client.generations.create({
   *   prompt:
   *     'A glass of iced coffee on a marble countertop, morning light streaming through a window',
   * });
   * ```
   */
  create(body: GenerationCreateParams, options?: RequestOptions): APIPromise<Generation> {
    return this._client.post('/generations', { body, ...options });
  }

  /**
   * Poll for generation status and output. On completion, the response includes
   * presigned URLs to download the generated images.
   *
   * @example
   * ```ts
   * const generation = await client.generations.get(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  get(generationID: string, options?: RequestOptions): APIPromise<Generation> {
    return this._client.get(path`/generations/${generationID}`, options);
  }
}

/**
 * Per-signal manual conditioning controls for video edits
 */
export interface AdvancedControls {
  /**
   * Depth / scene-geometry conditioning control
   */
  depth?: DepthControl | null;

  /**
   * Face-identity conditioning control
   */
  face?: FaceControl | null;

  /**
   * Surface-normals conditioning control
   */
  normals?: NormalsControl | null;

  /**
   * Pose / skeleton conditioning control
   */
  pose?: PoseControl | null;

  /**
   * Motion-trajectory conditioning control
   */
  trajectory?: TrajectoryControl | null;
}

/**
 * Depth / scene-geometry conditioning control
 */
export interface DepthControl {
  /**
   * Depth-map blur amount from 0 to 1. Higher values allow more geometric freedom.
   */
  blur?: number | null;

  /**
   * Enable or disable depth conditioning. Omit to use the model default.
   */
  enabled?: boolean | null;
}

/**
 * Face-identity conditioning control
 */
export interface FaceControl {
  /**
   * Enable or disable face conditioning. Omit to use the model default.
   */
  enabled?: boolean | null;
}

/**
 * Generation status and output
 */
export interface Generation {
  /**
   * Generation identifier
   */
  id: string;

  /**
   * Creation timestamp
   */
  created_at: string;

  /**
   * Model used
   */
  model: Model;

  /**
   * Current state of the generation
   */
  state: 'queued' | 'processing' | 'completed' | 'failed';

  /**
   * The kind of generation to perform
   */
  type: 'image' | 'image_edit' | 'video' | 'video_edit' | 'video_reframe' | 'layering';

  /**
   * Machine-readable failure code for programmatic handling
   */
  failure_code?: GenerationFailureCode | null;

  /**
   * Human-readable failure description
   */
  failure_reason?: string | null;

  /**
   * Generated outputs (populated on completion)
   */
  output?: Array<GenerationOutput>;
}

/**
 * Machine-readable failure code for programmatic handling
 */
export type GenerationFailureCode =
  | 'content_moderated'
  | 'generation_failed'
  | 'budget_exhausted'
  | 'output_not_found'
  | 'image_too_large'
  | 'unsupported_format'
  | 'corrupt_input'
  | 'invalid_request'
  | 'rate_limited';

/**
 * A single generated output
 */
export interface GenerationOutput {
  /**
   * Media type (e.g. image, video)
   */
  type: string;

  /**
   * Presigned URL (1hr expiry)
   */
  url: string;

  /**
   * Per-layer semantics for a type=layering output
   */
  layer?: GenerationOutput.Layer | null;
}

export namespace GenerationOutput {
  /**
   * Per-layer semantics for a type=layering output
   */
  export interface Layer {
    /**
     * Edge treatment of the layer's transparency — soft (hair/fur/glass), hard (solid
     * edges), or none (the opaque background)
     */
    alpha_hint: string;

    /**
     * Complete-element caption for the layer's content
     */
    description: string;

    /**
     * Layer position, front-to-back; the last layer is the background
     */
    index: number;

    /**
     * Short (1-2 word) layer name
     */
    label: string;
  }
}

/**
 * Media reference for guided generation. Provide exactly one of url, inline base64
 * data, generation_id, or file_id. URL/data references accept image media at image
 * positions; video_edit and video_reframe sources also accept source.url or
 * source.data when source.media_type is a video/\* MIME. generation_id chains
 * image_edit off a prior image output, video_edit/video_reframe off a prior video
 * output, and video.start_frame/end_frame for extension. file_id references a file
 * previously uploaded via POST /files — see the Files API.
 */
export interface ImageRef {
  /**
   * Base64-encoded image or video data
   */
  data?: string | null;

  /**
   * UUID of a file previously uploaded via POST /files. Skips URL fetch / base64
   * decode and reuses the file's pre-moderated backing artifact. The referenced file
   * must be owned by the same client and in state=ready. See the Files API for the
   * upload flow.
   */
  file_id?: string | null;

  /**
   * UUID of a prior generation owned by the same caller. Used on source for
   * image_edit, video_edit, and video_reframe chaining and on video.start_frame /
   * video.end_frame for video extension.
   */
  generation_id?: string | null;

  /**
   * MIME type (for example, image/jpeg or video/mp4). Required with data. Required
   * with source.url on video_edit/video_reframe so the route can dispatch video
   * ingest before fetching bytes; optional for image URLs.
   */
  media_type?: string | null;

  /**
   * Publicly accessible image URL, or a video URL when used as source for
   * video_edit/video_reframe with media_type=video/\*.
   */
  url?: string | null;
}

/**
 * Model identifier. `uni-1` is the default image tier; `uni-1-max` produces
 * higher-quality output than `uni-1` at a higher per-image price. `ray-3.2` is the
 * public video model for text-to-video, image-to-video, and video-to-video
 * editing.
 */
export type Model = 'uni-1' | 'uni-1-max' | 'ray-3.2';

/**
 * Surface-normals conditioning control
 */
export interface NormalsControl {
  /**
   * Surface-normals augmentation from 0 to 1. Higher values allow more
   * reinterpretation of surface geometry.
   */
  augmentation?: number | null;

  /**
   * Enable or disable normals conditioning. Omit to use the model default.
   */
  enabled?: boolean | null;
}

/**
 * Pose / skeleton conditioning control
 */
export interface PoseControl {
  /**
   * Enable or disable pose conditioning. Omit to use the model default.
   */
  enabled?: boolean | null;

  /**
   * Pose-conditioning strength
   */
  strength?: PoseControlStrength | null;
}

/**
 * Pose-conditioning strength
 */
export type PoseControlStrength = 'precise' | 'coarse';

/**
 * Normalized source rectangle inside the output canvas for video_reframe. Omit to
 * let the model choose the default centered-fit crop.
 */
export interface SourcePosition {
  /**
   * Source rectangle height, as a fraction of canvas height. Up to 2.0 so the source
   * can bleed off-canvas.
   */
  h_norm: number;

  /**
   * Source rectangle width, as a fraction of canvas width. Up to 2.0 so the source
   * can bleed off-canvas.
   */
  w_norm: number;

  /**
   * Left edge of the source rectangle, as a fraction of canvas width. May be
   * negative when the source extends off-canvas.
   */
  x_norm: number;

  /**
   * Top edge of the source rectangle, as a fraction of canvas height. May be
   * negative when the source extends off-canvas.
   */
  y_norm: number;
}

/**
 * Motion-trajectory conditioning control
 */
export interface TrajectoryControl {
  /**
   * Enable or disable trajectory conditioning. Omit to use the model default.
   */
  enabled?: boolean | null;

  /**
   * Point-trajectory sparsity from 0 to 1. Higher values use fewer motion anchors.
   */
  sparsity?: number | null;
}

/**
 * Video duration
 */
export type VideoDuration = '5s' | '10s';

/**
 * Ray 3.2 video-to-video edit controls. Only valid under `video.edit` when `type`
 * is `video_edit`. The source video must be 18 seconds or shorter; output duration
 * matches the source.
 */
export interface VideoEditOptions {
  /**
   * When true, the model derives the control schedule from the source video. When
   * omitted, supplying strength or controls implies manual mode.
   */
  auto_controls?: boolean | null;

  /**
   * Per-signal manual conditioning controls for video edits
   */
  controls?: AdvancedControls | null;

  /**
   * Parallel list of non-negative, unique frame positions in the source video's
   * frame grid where each keyframes[i] is anchored. Must match keyframes in length.
   */
  keyframe_indexes?: Array<number> | null;

  /**
   * Multi-anchor guide-frame images at arbitrary source-frame positions (parallel
   * with keyframe_indexes). Up to 64 anchors. Mutually exclusive with
   * video.start_frame (the single-anchor case). Each entry takes the same ImageRef
   * shape as source / image_ref[].
   */
  keyframes?: Array<ImageRef> | null;

  /**
   * How much a video edit preserves or reimagines the source
   */
  strength?: VideoEditStrength | null;
}

/**
 * How much a video edit preserves or reimagines the source
 */
export type VideoEditStrength =
  | 'adhere_1'
  | 'adhere_2'
  | 'adhere_3'
  | 'flex_1'
  | 'flex_2'
  | 'flex_3'
  | 'reimagine_1'
  | 'reimagine_2'
  | 'reimagine_3';

/**
 * Ray 3.2 video request options. Common output settings live at the top level for
 * `type=video`, `type=video_edit`, and `type=video_reframe`; video-to-video
 * conditioning lives under `edit`.
 */
export interface VideoOptions {
  /**
   * Video duration
   */
  duration?: VideoDuration | null;

  /**
   * Ray 3.2 video-to-video edit controls. Only valid under `video.edit` when `type`
   * is `video_edit`. The source video must be 18 seconds or shorter; output duration
   * matches the source.
   */
  edit?: VideoEditOptions | null;

  /**
   * Media reference for guided generation. Provide exactly one of url, inline base64
   * data, generation_id, or file_id. URL/data references accept image media at image
   * positions; video_edit and video_reframe sources also accept source.url or
   * source.data when source.media_type is a video/\* MIME. generation_id chains
   * image_edit off a prior image output, video_edit/video_reframe off a prior video
   * output, and video.start_frame/end_frame for extension. file_id references a file
   * previously uploaded via POST /files — see the Files API.
   */
  end_frame?: ImageRef | null;

  /**
   * Export EXR alongside the MP4. Requires hdr=true.
   */
  exr_export?: boolean | null;

  /**
   * Generate HDR video. Requires HDR access. Not supported for video_reframe.
   */
  hdr?: boolean | null;

  /**
   * Parallel list of non-negative, unique output-frame positions where each
   * keyframes[i] is anchored, in the duration x 24fps grid (5s -> 0..120, 10s ->
   * 0..240). Must match keyframes in length.
   */
  keyframe_indexes?: Array<number> | null;

  /**
   * Image-to-video guide frames (type=video only), each pinned to an output-frame
   * position via the parallel keyframe_indexes. 1-64 anchors: a single anchor is a
   * valid start-pinned i2v (an alternate to start_frame), and any count up to 64
   * places guide frames at arbitrary positions. Unlike start_frame/end_frame (the
   * legacy 2-frame surface), this supports arbitrary positions, 10s durations, and
   * HDR. Mutually exclusive with start_frame / end_frame / loop. Only supported on
   * model ray-3.2. For video-to-video keyframes use video.edit.keyframes on
   * type=video_edit instead.
   */
  keyframes?: Array<ImageRef> | null;

  /**
   * Generate a seamlessly looping video. Only valid for type=video; not supported
   * with duration=10s or hdr=true.
   */
  loop?: boolean | null;

  /**
   * Ray 3.2 video output resolution. 360p is the draft tier (fast, low-cost
   * previews), accepted on type=video, video_edit, and video_reframe; on type=video
   * it is SDR-only (not valid with hdr=true). 1080p is public for video generation;
   * video_reframe 1080p is still rolling out and may return a coming-soon validation
   * error until enabled for the caller.
   */
  resolution?: VideoResolution | null;

  /**
   * Normalized source rectangle inside the output canvas for video_reframe. Omit to
   * let the model choose the default centered-fit crop.
   */
  source_position?: SourcePosition | null;

  /**
   * Media reference for guided generation. Provide exactly one of url, inline base64
   * data, generation_id, or file_id. URL/data references accept image media at image
   * positions; video_edit and video_reframe sources also accept source.url or
   * source.data when source.media_type is a video/\* MIME. generation_id chains
   * image_edit off a prior image output, video_edit/video_reframe off a prior video
   * output, and video.start_frame/end_frame for extension. file_id references a file
   * previously uploaded via POST /files — see the Files API.
   */
  start_frame?: ImageRef | null;
}

/**
 * Ray 3.2 video output resolution. 360p is the draft tier (fast, low-cost
 * previews), accepted on type=video, video_edit, and video_reframe; on type=video
 * it is SDR-only (not valid with hdr=true). 1080p is public for video generation;
 * video_reframe 1080p is still rolling out and may return a coming-soon validation
 * error until enabled for the caller.
 */
export type VideoResolution = '360p' | '540p' | '720p' | '1080p';

/**
 * One tool on the orchestration spec's tool surface. Exactly one binding field
 * applies per provider kind: `catalog` for `creative_action`, `agent_name` for
 * `sub_agent`, `skill_slug` for `skill`. `client` and `webhook` need no extra
 * binding.
 */
export interface ToolSpec {
  /**
   * Tool name the planner may call
   */
  name: string;

  /**
   * Where the tool executes
   */
  provider: 'client' | 'webhook' | 'creative_action' | 'sub_agent' | 'skill';

  /**
   * Sub-agent name when provider is sub_agent
   */
  agent_name?: string | null;

  /**
   * Catalog id when provider is creative_action
   */
  catalog?: string | null;

  /**
   * Optional hint injected into planner context
   */
  context_hint?: string | null;

  /**
   * Human-readable tool description
   */
  description?: string;

  /**
   * JSON Schema for the tool's arguments
   */
  parameters?: { [key: string]: unknown };

  /**
   * Skill slug when provider is skill
   */
  skill_slug?: string | null;
}

/**
 * Partner-defined sub-agent. Sub-agents cannot nest; topology is root plus
 * leaves.
 */
export interface OrchestrationAgentDef {
  description: string;

  name: string;

  /**
   * System prompt for this sub-agent
   */
  system_context: string;

  /**
   * Tool names this sub-agent may call
   */
  tools: Array<string>;

  allow_dynamic_tool_discovery?: boolean;

  max_budget_credits?: number | null;

  max_turns?: number;

  model_override?: string | null;

  /**
   * Playbook slugs pinned on this sub-agent
   */
  skills?: Array<string>;

  timeout_seconds?: number;
}

/**
 * Ephemeral request-body playbook. Requires the `inline_skills` capability;
 * otherwise the request 422s.
 */
export interface InlinePlaybook {
  /**
   * Playbook body (SKILL.md contents)
   */
  guidance: string;

  name: string;

  /**
   * Sub-skill slugs
   */
  allowed_skills?: Array<string> | null;

  allowed_tools?: Array<string> | null;

  /**
   * Registered schema_ref or ad-hoc JSON Schema
   */
  artifact_schema?: string | { [key: string]: unknown } | null;

  generation_defaults?: GenerationConfig | null;
}

/**
 * A playbook reference. Provide exactly one of `slug` or `inline`. Durable
 * slugs require the `sdk_skills` capability; inline bodies require
 * `inline_skills`.
 */
export interface SkillRef {
  inline?: InlinePlaybook | null;

  /**
   * Always inject this slug's body into compiled system guidance instead of the
   * progressive-disclosure menu.
   */
  inject?: boolean;

  /**
   * Durable skill slug resolved against the scope realm
   */
  slug?: string | null;
}

/**
 * Select a whole skill tree by slug and optional version. Requires the
 * `sdk_skills` capability.
 */
export interface SkillTreeRef {
  slug: string;

  /**
   * Tree version label, or omit for latest
   */
  version?: string | null;
}

/**
 * Checkpoint / profile selection for one provider binding
 */
export interface CheckpointRef {
  keyframe_profile?: 't2i' | 'mref' | 'storyboard' | null;

  uni1_task_type?: string | null;
}

/**
 * Provider pin plus default params for one modality
 */
export interface GenerationProviderBinding {
  /**
   * Known generation provider id, e.g. `uni-1` or `ray-3.2`. Request-level pins
   * require the `generation_provider_override` capability; without it they are
   * silently stripped.
   */
  provider_id: string;

  checkpoint?: CheckpointRef | null;

  /**
   * Resolution, duration, stitch strategy, and similar
   */
  defaults?: { [key: string]: unknown };
}

/**
 * Request-scoped image parameters merged onto the winning image binding after
 * provider resolution. Not gated by `generation_provider_override`.
 */
export interface ImageDefaultsOverlay {
  aspect_ratio?: string | null;
}

/**
 * Per-modality provider bindings and image defaults
 */
export interface GenerationConfig {
  image_defaults_overlay?: ImageDefaultsOverlay | null;

  image_provider?: GenerationProviderBinding | null;

  video_provider?: GenerationProviderBinding | null;
}

/**
 * Credit ceilings enforced before dispatch
 */
export interface CostPolicy {
  fail_open?: boolean;

  /**
   * Hard ceiling across planning plus image plus video
   */
  max_total_credits?: number | null;

  /**
   * Stage role to credit cap
   */
  per_stage_caps?: { [key: string]: number };
}

/**
 * User-supplied reference image seeded into the storyboard pool
 */
export interface ReferenceImageInput {
  /**
   * Slot name addressable by skills and the planner
   */
  id: string;

  /**
   * Image ref id or attachment rsid
   */
  image_ref: string;

  description?: string | null;
}

/**
 * Request-addressable envelope for an orchestrated run. On POST /generations
 * this becomes a one-shot agentic session (planner turns, tool calls, then
 * completion). Capability-gated on `orchestration_spec`: silently stripped
 * without it. Mutually exclusive with `agent_def`, `agent_def_slug`, and
 * `skip_subagent=true`. Skills, catalog tools, and provider pins have
 * additional capability gates.
 */
export interface OrchestrationSpec {
  /**
   * Named sub-agent topology (single level)
   */
  agents?: { [key: string]: OrchestrationAgentDef };

  cost_policy?: CostPolicy | null;

  /**
   * Auto-activated at session start
   */
  default_skill?: string | null;

  generation?: GenerationConfig;

  /**
   * System prompt fragment for the planner
   */
  guidance?: string | null;

  /**
   * Per-session concurrent GPU job cap
   */
  max_parallel_jobs?: number | null;

  max_output_tokens?: number | null;

  /**
   * Planner turn budget for this run
   */
  max_turns?: number;

  /**
   * Planner LLM for this run (provider-prefixed, e.g.
   * `anthropic/claude-opus-4-8`)
   */
  model?: string | null;

  /**
   * Registered schema_ref, e.g. `unified_storyboard/v1`
   */
  output_artifact?: string | null;

  reasoning_effort?: 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;

  reference_images?: Array<ReferenceImageInput>;

  skill_tree?: SkillTreeRef | null;

  /**
   * Playbooks the planner may activate
   */
  skills?: Array<SkillRef>;

  spec_version?: number;

  target_duration_seconds?: number | null;

  /**
   * Tool universe for this run
   */
  tools?: Array<ToolSpec>;
}

export interface GenerationCreateParams {
  /**
   * Text prompt
   */
  prompt: string;

  /**
   * Output aspect ratio. Valid values depend on the selected model and generation
   * type; the server validates the final model-specific set.
   */
  aspect_ratio?:
    | '3:1'
    | '2:1'
    | '21:9'
    | '16:9'
    | '4:3'
    | '3:2'
    | '1:1'
    | '3:4'
    | '2:3'
    | '9:16'
    | '1:2'
    | '1:3'
    | null;

  /**
   * Reference images for style/content guidance. Up to 9 for type 'image', up to 8
   * for type 'image_edit'.
   */
  image_ref?: Array<ImageRef>;

  /**
   * Layer-extraction options for type=layering (model uni-1). The image to decompose
   * rides body.source; body.prompt optionally guides how to split it (max 500
   * characters). The server plans the layers automatically before generating.
   */
  layering?: GenerationCreateParams.Layering | null;

  /**
   * Model identifier. `uni-1` is the default image tier; `uni-1-max` produces
   * higher-quality output than `uni-1` at a higher per-image price. `ray-3.2` is the
   * public video model for text-to-video, image-to-video, and video-to-video
   * editing.
   */
  model?: Model;

  /**
   * Orchestration envelope for an agentic one-shot: guidance, tools, sub-agent
   * topology, skills, generation routing, and cost policy. A request carrying it
   * becomes a one-shot orchestrated session. Capability-gated on
   * `orchestration_spec` (silently stripped without it). Mutually exclusive with
   * `agent_def`, `agent_def_slug`, and `skip_subagent=true`.
   */
  orchestration_spec?: OrchestrationSpec | null;

  /**
   * Output image format
   */
  output_format?: 'png' | 'jpeg' | null;

  /**
   * Media reference for guided generation. Provide exactly one of url, inline base64
   * data, generation_id, or file_id. URL/data references accept image media at image
   * positions; video_edit and video_reframe sources also accept source.url or
   * source.data when source.media_type is a video/\* MIME. generation_id chains
   * image_edit off a prior image output, video_edit/video_reframe off a prior video
   * output, and video.start_frame/end_frame for extension. file_id references a file
   * previously uploaded via POST /files — see the Files API.
   */
  source?: ImageRef | null;

  /**
   * Style preset (auto, manga)
   */
  style?: 'auto' | 'manga';

  /**
   * The kind of generation to perform
   */
  type?: 'image' | 'image_edit' | 'video' | 'video_edit' | 'video_reframe' | 'layering';

  /**
   * Your end-user's stable opaque identifier (no PII). Forwarded to upstream model
   * providers as their per-user tagging field so trust & safety violations can be
   * attributed to a specific end-user rather than the whole API account. Also used
   * for per-end-user usage breakdowns in /v1/usage. Strongly recommended for partner
   * integrations.
   */
  user_id?: string | null;

  /**
   * Ray 3.2 video request options. Common output settings live at the top level for
   * `type=video`, `type=video_edit`, and `type=video_reframe`; video-to-video
   * conditioning lives under `edit`.
   */
  video?: VideoOptions | null;

  /**
   * Enable web search grounding — the agent can search the web and download
   * reference images before generating.
   */
  web_search?: boolean;
}

export namespace GenerationCreateParams {
  /**
   * Layer-extraction options for type=layering (model uni-1). The image to decompose
   * rides body.source; body.prompt optionally guides how to split it (max 500
   * characters). The server plans the layers automatically before generating.
   */
  export interface Layering {
    /**
     * Output resolution for every extracted layer. 1k is faster and lower cost; 2k
     * re-renders each layer at higher quality (priced higher, per layer).
     */
    resolution?: '1k' | '2k';
  }
}

export declare namespace Generations {
  export {
    type AdvancedControls as AdvancedControls,
    type DepthControl as DepthControl,
    type FaceControl as FaceControl,
    type Generation as Generation,
    type GenerationFailureCode as GenerationFailureCode,
    type GenerationOutput as GenerationOutput,
    type ImageRef as ImageRef,
    type Model as Model,
    type NormalsControl as NormalsControl,
    type PoseControl as PoseControl,
    type PoseControlStrength as PoseControlStrength,
    type SourcePosition as SourcePosition,
    type TrajectoryControl as TrajectoryControl,
    type VideoDuration as VideoDuration,
    type VideoEditOptions as VideoEditOptions,
    type VideoEditStrength as VideoEditStrength,
    type VideoOptions as VideoOptions,
    type VideoResolution as VideoResolution,
    type GenerationCreateParams as GenerationCreateParams,
    type OrchestrationSpec as OrchestrationSpec,
    type ToolSpec as ToolSpec,
    type OrchestrationAgentDef as OrchestrationAgentDef,
    type InlinePlaybook as InlinePlaybook,
    type SkillRef as SkillRef,
    type SkillTreeRef as SkillTreeRef,
    type CheckpointRef as CheckpointRef,
    type GenerationProviderBinding as GenerationProviderBinding,
    type ImageDefaultsOverlay as ImageDefaultsOverlay,
    type GenerationConfig as GenerationConfig,
    type CostPolicy as CostPolicy,
    type ReferenceImageInput as ReferenceImageInput,
  };
}
