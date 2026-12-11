import { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type AboutServerPayloadKeySpecifier = (
    | 'buildTime'
    | 'buildType'
    | 'discord'
    | 'github'
    | 'name'
    | 'platformInfo'
    | 'revision'
    | 'version'
    | AboutServerPayloadKeySpecifier
)[];
export type AboutServerPayloadFieldPolicy = {
    buildTime?: FieldPolicy<any> | FieldReadFunction<any>;
    buildType?: FieldPolicy<any> | FieldReadFunction<any>;
    discord?: FieldPolicy<any> | FieldReadFunction<any>;
    github?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    platformInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    revision?: FieldPolicy<any> | FieldReadFunction<any>;
    version?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AboutWebUIKeySpecifier = ('channel' | 'tag' | 'updateTimestamp' | AboutWebUIKeySpecifier)[];
export type AboutWebUIFieldPolicy = {
    channel?: FieldPolicy<any> | FieldReadFunction<any>;
    tag?: FieldPolicy<any> | FieldReadFunction<any>;
    updateTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddExtensionStorePayloadKeySpecifier = (
    | 'clientMutationId'
    | 'extensionStore'
    | AddExtensionStorePayloadKeySpecifier
)[];
export type AddExtensionStorePayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    extensionStore?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BackupRestoreStatusKeySpecifier = (
    | 'mangaProgress'
    | 'state'
    | 'totalManga'
    | BackupRestoreStatusKeySpecifier
)[];
export type BackupRestoreStatusFieldPolicy = {
    mangaProgress?: FieldPolicy<any> | FieldReadFunction<any>;
    state?: FieldPolicy<any> | FieldReadFunction<any>;
    totalManga?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BindTrackPayloadKeySpecifier = ('clientMutationId' | 'trackRecord' | BindTrackPayloadKeySpecifier)[];
export type BindTrackPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    trackRecord?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BindTrackRecordPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'trackRecord'
    | BindTrackRecordPayloadKeySpecifier
)[];
export type BindTrackRecordPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    trackRecord?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CategoryEdgeKeySpecifier = ('cursor' | 'node' | CategoryEdgeKeySpecifier)[];
export type CategoryEdgeFieldPolicy = {
    cursor?: FieldPolicy<any> | FieldReadFunction<any>;
    node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CategoryMetaTypeKeySpecifier = (
    | 'category'
    | 'categoryId'
    | 'key'
    | 'value'
    | CategoryMetaTypeKeySpecifier
)[];
export type CategoryMetaTypeFieldPolicy = {
    category?: FieldPolicy<any> | FieldReadFunction<any>;
    categoryId?: FieldPolicy<any> | FieldReadFunction<any>;
    key?: FieldPolicy<any> | FieldReadFunction<any>;
    value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CategoryNodeListKeySpecifier = (
    | 'edges'
    | 'nodes'
    | 'pageInfo'
    | 'totalCount'
    | CategoryNodeListKeySpecifier
)[];
export type CategoryNodeListFieldPolicy = {
    edges?: FieldPolicy<any> | FieldReadFunction<any>;
    nodes?: FieldPolicy<any> | FieldReadFunction<any>;
    pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CategoryTypeKeySpecifier = (
    | 'default'
    | 'id'
    | 'includeInDownload'
    | 'includeInUpdate'
    | 'isDefaultCategory'
    | 'mangas'
    | 'meta'
    | 'name'
    | 'order'
    | CategoryTypeKeySpecifier
)[];
export type CategoryTypeFieldPolicy = {
    default?: FieldPolicy<any> | FieldReadFunction<any>;
    id?: FieldPolicy<any> | FieldReadFunction<any>;
    includeInDownload?: FieldPolicy<any> | FieldReadFunction<any>;
    includeInUpdate?: FieldPolicy<any> | FieldReadFunction<any>;
    isDefaultCategory?: FieldPolicy<any> | FieldReadFunction<any>;
    mangas?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    order?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CategoryUpdateTypeKeySpecifier = ('category' | 'status' | CategoryUpdateTypeKeySpecifier)[];
export type CategoryUpdateTypeFieldPolicy = {
    category?: FieldPolicy<any> | FieldReadFunction<any>;
    status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ChapterEdgeKeySpecifier = ('cursor' | 'node' | ChapterEdgeKeySpecifier)[];
export type ChapterEdgeFieldPolicy = {
    cursor?: FieldPolicy<any> | FieldReadFunction<any>;
    node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ChapterMetaTypeKeySpecifier = ('chapter' | 'chapterId' | 'key' | 'value' | ChapterMetaTypeKeySpecifier)[];
export type ChapterMetaTypeFieldPolicy = {
    chapter?: FieldPolicy<any> | FieldReadFunction<any>;
    chapterId?: FieldPolicy<any> | FieldReadFunction<any>;
    key?: FieldPolicy<any> | FieldReadFunction<any>;
    value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ChapterNodeListKeySpecifier = (
    | 'edges'
    | 'nodes'
    | 'pageInfo'
    | 'totalCount'
    | ChapterNodeListKeySpecifier
)[];
export type ChapterNodeListFieldPolicy = {
    edges?: FieldPolicy<any> | FieldReadFunction<any>;
    nodes?: FieldPolicy<any> | FieldReadFunction<any>;
    pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ChapterTypeKeySpecifier = (
    | 'chapterNumber'
    | 'fetchedAt'
    | 'id'
    | 'isBookmarked'
    | 'isDownloaded'
    | 'isRead'
    | 'lastPageRead'
    | 'lastReadAt'
    | 'manga'
    | 'mangaId'
    | 'meta'
    | 'name'
    | 'pageCount'
    | 'realUrl'
    | 'scanlator'
    | 'sourceOrder'
    | 'uploadDate'
    | 'url'
    | ChapterTypeKeySpecifier
)[];
export type ChapterTypeFieldPolicy = {
    chapterNumber?: FieldPolicy<any> | FieldReadFunction<any>;
    fetchedAt?: FieldPolicy<any> | FieldReadFunction<any>;
    id?: FieldPolicy<any> | FieldReadFunction<any>;
    isBookmarked?: FieldPolicy<any> | FieldReadFunction<any>;
    isDownloaded?: FieldPolicy<any> | FieldReadFunction<any>;
    isRead?: FieldPolicy<any> | FieldReadFunction<any>;
    lastPageRead?: FieldPolicy<any> | FieldReadFunction<any>;
    lastReadAt?: FieldPolicy<any> | FieldReadFunction<any>;
    manga?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    pageCount?: FieldPolicy<any> | FieldReadFunction<any>;
    realUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    scanlator?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceOrder?: FieldPolicy<any> | FieldReadFunction<any>;
    uploadDate?: FieldPolicy<any> | FieldReadFunction<any>;
    url?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckBoxFilterKeySpecifier = ('default' | 'name' | CheckBoxFilterKeySpecifier)[];
export type CheckBoxFilterFieldPolicy = {
    default?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckBoxPreferenceKeySpecifier = (
    | 'currentValue'
    | 'default'
    | 'enabled'
    | 'key'
    | 'summary'
    | 'title'
    | 'visible'
    | CheckBoxPreferenceKeySpecifier
)[];
export type CheckBoxPreferenceFieldPolicy = {
    currentValue?: FieldPolicy<any> | FieldReadFunction<any>;
    default?: FieldPolicy<any> | FieldReadFunction<any>;
    enabled?: FieldPolicy<any> | FieldReadFunction<any>;
    key?: FieldPolicy<any> | FieldReadFunction<any>;
    summary?: FieldPolicy<any> | FieldReadFunction<any>;
    title?: FieldPolicy<any> | FieldReadFunction<any>;
    visible?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CheckForServerUpdatesPayloadKeySpecifier = (
    | 'channel'
    | 'tag'
    | 'url'
    | CheckForServerUpdatesPayloadKeySpecifier
)[];
export type CheckForServerUpdatesPayloadFieldPolicy = {
    channel?: FieldPolicy<any> | FieldReadFunction<any>;
    tag?: FieldPolicy<any> | FieldReadFunction<any>;
    url?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ClearCachedImagesPayloadKeySpecifier = (
    | 'cachedPages'
    | 'cachedThumbnails'
    | 'clientMutationId'
    | 'downloadedThumbnails'
    | ClearCachedImagesPayloadKeySpecifier
)[];
export type ClearCachedImagesPayloadFieldPolicy = {
    cachedPages?: FieldPolicy<any> | FieldReadFunction<any>;
    cachedThumbnails?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadedThumbnails?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ClearCookiesAndCachePayloadKeySpecifier = ('clientMutationId' | ClearCookiesAndCachePayloadKeySpecifier)[];
export type ClearCookiesAndCachePayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ClearDownloaderPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'downloadStatus'
    | ClearDownloaderPayloadKeySpecifier
)[];
export type ClearDownloaderPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadStatus?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ClearTimeRangePayloadKeySpecifier = ('clientMutationId' | 'result' | ClearTimeRangePayloadKeySpecifier)[];
export type ClearTimeRangePayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    result?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ConfirmPurgePayloadKeySpecifier = ('clientMutationId' | 'purged' | ConfirmPurgePayloadKeySpecifier)[];
export type ConfirmPurgePayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    purged?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateBackupPayloadKeySpecifier = ('clientMutationId' | 'url' | CreateBackupPayloadKeySpecifier)[];
export type CreateBackupPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    url?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateCategoryPayloadKeySpecifier = ('category' | 'clientMutationId' | CreateCategoryPayloadKeySpecifier)[];
export type CreateCategoryPayloadFieldPolicy = {
    category?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateMergePayloadKeySpecifier = ('clientMutationId' | 'result' | CreateMergePayloadKeySpecifier)[];
export type CreateMergePayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    result?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CreateMergesPayloadKeySpecifier = ('clientMutationId' | 'results' | CreateMergesPayloadKeySpecifier)[];
export type CreateMergesPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    results?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteCategoryMetaPayloadKeySpecifier = (
    | 'category'
    | 'clientMutationId'
    | 'meta'
    | DeleteCategoryMetaPayloadKeySpecifier
)[];
export type DeleteCategoryMetaPayloadFieldPolicy = {
    category?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteCategoryMetasPayloadKeySpecifier = (
    | 'categories'
    | 'clientMutationId'
    | 'metas'
    | DeleteCategoryMetasPayloadKeySpecifier
)[];
export type DeleteCategoryMetasPayloadFieldPolicy = {
    categories?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    metas?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteCategoryPayloadKeySpecifier = (
    | 'category'
    | 'clientMutationId'
    | 'mangas'
    | DeleteCategoryPayloadKeySpecifier
)[];
export type DeleteCategoryPayloadFieldPolicy = {
    category?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    mangas?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteChapterMetaPayloadKeySpecifier = (
    | 'chapter'
    | 'clientMutationId'
    | 'meta'
    | DeleteChapterMetaPayloadKeySpecifier
)[];
export type DeleteChapterMetaPayloadFieldPolicy = {
    chapter?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteChapterMetasPayloadKeySpecifier = (
    | 'chapters'
    | 'clientMutationId'
    | 'metas'
    | DeleteChapterMetasPayloadKeySpecifier
)[];
export type DeleteChapterMetasPayloadFieldPolicy = {
    chapters?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    metas?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteDownloadedChapterPayloadKeySpecifier = (
    | 'chapters'
    | 'clientMutationId'
    | DeleteDownloadedChapterPayloadKeySpecifier
)[];
export type DeleteDownloadedChapterPayloadFieldPolicy = {
    chapters?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteDownloadedChaptersPayloadKeySpecifier = (
    | 'chapters'
    | 'clientMutationId'
    | DeleteDownloadedChaptersPayloadKeySpecifier
)[];
export type DeleteDownloadedChaptersPayloadFieldPolicy = {
    chapters?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteGlobalMetaPayloadKeySpecifier = ('clientMutationId' | 'meta' | DeleteGlobalMetaPayloadKeySpecifier)[];
export type DeleteGlobalMetaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteGlobalMetasPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'metas'
    | DeleteGlobalMetasPayloadKeySpecifier
)[];
export type DeleteGlobalMetasPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    metas?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteMangaMetaPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'manga'
    | 'meta'
    | DeleteMangaMetaPayloadKeySpecifier
)[];
export type DeleteMangaMetaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    manga?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteMangaMetasPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'mangas'
    | 'metas'
    | DeleteMangaMetasPayloadKeySpecifier
)[];
export type DeleteMangaMetasPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    mangas?: FieldPolicy<any> | FieldReadFunction<any>;
    metas?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteMergePresetPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'deleted'
    | DeleteMergePresetPayloadKeySpecifier
)[];
export type DeleteMergePresetPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    deleted?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteSourceMetaPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'meta'
    | 'source'
    | DeleteSourceMetaPayloadKeySpecifier
)[];
export type DeleteSourceMetaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
    source?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DeleteSourceMetasPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'metas'
    | 'sources'
    | DeleteSourceMetasPayloadKeySpecifier
)[];
export type DeleteSourceMetasPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    metas?: FieldPolicy<any> | FieldReadFunction<any>;
    sources?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DequeueChapterDownloadPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'downloadStatus'
    | DequeueChapterDownloadPayloadKeySpecifier
)[];
export type DequeueChapterDownloadPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadStatus?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DequeueChapterDownloadsPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'downloadStatus'
    | DequeueChapterDownloadsPayloadKeySpecifier
)[];
export type DequeueChapterDownloadsPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadStatus?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DoctorRunPayloadKeySpecifier = ('clientMutationId' | 'report' | DoctorRunPayloadKeySpecifier)[];
export type DoctorRunPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    report?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DownloadEdgeKeySpecifier = ('cursor' | 'node' | DownloadEdgeKeySpecifier)[];
export type DownloadEdgeFieldPolicy = {
    cursor?: FieldPolicy<any> | FieldReadFunction<any>;
    node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DownloadMergedMangaPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'queued'
    | DownloadMergedMangaPayloadKeySpecifier
)[];
export type DownloadMergedMangaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    queued?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DownloadNodeListKeySpecifier = (
    | 'edges'
    | 'nodes'
    | 'pageInfo'
    | 'totalCount'
    | DownloadNodeListKeySpecifier
)[];
export type DownloadNodeListFieldPolicy = {
    edges?: FieldPolicy<any> | FieldReadFunction<any>;
    nodes?: FieldPolicy<any> | FieldReadFunction<any>;
    pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DownloadStatusKeySpecifier = ('queue' | 'state' | DownloadStatusKeySpecifier)[];
export type DownloadStatusFieldPolicy = {
    queue?: FieldPolicy<any> | FieldReadFunction<any>;
    state?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DownloadTypeKeySpecifier = (
    | 'chapter'
    | 'manga'
    | 'position'
    | 'progress'
    | 'state'
    | 'tries'
    | DownloadTypeKeySpecifier
)[];
export type DownloadTypeFieldPolicy = {
    chapter?: FieldPolicy<any> | FieldReadFunction<any>;
    manga?: FieldPolicy<any> | FieldReadFunction<any>;
    position?: FieldPolicy<any> | FieldReadFunction<any>;
    progress?: FieldPolicy<any> | FieldReadFunction<any>;
    state?: FieldPolicy<any> | FieldReadFunction<any>;
    tries?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DownloadUpdateKeySpecifier = ('download' | 'type' | DownloadUpdateKeySpecifier)[];
export type DownloadUpdateFieldPolicy = {
    download?: FieldPolicy<any> | FieldReadFunction<any>;
    type?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DownloadUpdatesKeySpecifier = (
    | 'initial'
    | 'omittedUpdates'
    | 'state'
    | 'updates'
    | DownloadUpdatesKeySpecifier
)[];
export type DownloadUpdatesFieldPolicy = {
    initial?: FieldPolicy<any> | FieldReadFunction<any>;
    omittedUpdates?: FieldPolicy<any> | FieldReadFunction<any>;
    state?: FieldPolicy<any> | FieldReadFunction<any>;
    updates?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EdgeKeySpecifier = ('cursor' | 'node' | EdgeKeySpecifier)[];
export type EdgeFieldPolicy = {
    cursor?: FieldPolicy<any> | FieldReadFunction<any>;
    node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EditTextPreferenceKeySpecifier = (
    | 'currentValue'
    | 'default'
    | 'dialogMessage'
    | 'dialogTitle'
    | 'enabled'
    | 'key'
    | 'summary'
    | 'text'
    | 'title'
    | 'visible'
    | EditTextPreferenceKeySpecifier
)[];
export type EditTextPreferenceFieldPolicy = {
    currentValue?: FieldPolicy<any> | FieldReadFunction<any>;
    default?: FieldPolicy<any> | FieldReadFunction<any>;
    dialogMessage?: FieldPolicy<any> | FieldReadFunction<any>;
    dialogTitle?: FieldPolicy<any> | FieldReadFunction<any>;
    enabled?: FieldPolicy<any> | FieldReadFunction<any>;
    key?: FieldPolicy<any> | FieldReadFunction<any>;
    summary?: FieldPolicy<any> | FieldReadFunction<any>;
    text?: FieldPolicy<any> | FieldReadFunction<any>;
    title?: FieldPolicy<any> | FieldReadFunction<any>;
    visible?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EnqueueChapterDownloadPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'downloadStatus'
    | EnqueueChapterDownloadPayloadKeySpecifier
)[];
export type EnqueueChapterDownloadPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadStatus?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EnqueueChapterDownloadsPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'downloadStatus'
    | EnqueueChapterDownloadsPayloadKeySpecifier
)[];
export type EnqueueChapterDownloadsPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadStatus?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ExtensionEdgeKeySpecifier = ('cursor' | 'node' | ExtensionEdgeKeySpecifier)[];
export type ExtensionEdgeFieldPolicy = {
    cursor?: FieldPolicy<any> | FieldReadFunction<any>;
    node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ExtensionNodeListKeySpecifier = (
    | 'edges'
    | 'nodes'
    | 'pageInfo'
    | 'totalCount'
    | ExtensionNodeListKeySpecifier
)[];
export type ExtensionNodeListFieldPolicy = {
    edges?: FieldPolicy<any> | FieldReadFunction<any>;
    nodes?: FieldPolicy<any> | FieldReadFunction<any>;
    pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ExtensionStoreEdgeKeySpecifier = ('cursor' | 'node' | ExtensionStoreEdgeKeySpecifier)[];
export type ExtensionStoreEdgeFieldPolicy = {
    cursor?: FieldPolicy<any> | FieldReadFunction<any>;
    node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ExtensionStoreNodeListKeySpecifier = (
    | 'edges'
    | 'nodes'
    | 'pageInfo'
    | 'totalCount'
    | ExtensionStoreNodeListKeySpecifier
)[];
export type ExtensionStoreNodeListFieldPolicy = {
    edges?: FieldPolicy<any> | FieldReadFunction<any>;
    nodes?: FieldPolicy<any> | FieldReadFunction<any>;
    pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ExtensionStoreTypeKeySpecifier = (
    | 'badgeLabel'
    | 'contactDiscord'
    | 'contactWebsite'
    | 'extensionListUrl'
    | 'extensions'
    | 'indexUrl'
    | 'isLegacy'
    | 'name'
    | 'signingKey'
    | ExtensionStoreTypeKeySpecifier
)[];
export type ExtensionStoreTypeFieldPolicy = {
    badgeLabel?: FieldPolicy<any> | FieldReadFunction<any>;
    contactDiscord?: FieldPolicy<any> | FieldReadFunction<any>;
    contactWebsite?: FieldPolicy<any> | FieldReadFunction<any>;
    extensionListUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    extensions?: FieldPolicy<any> | FieldReadFunction<any>;
    indexUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    isLegacy?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    signingKey?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ExtensionTypeKeySpecifier = (
    | 'apkName'
    | 'apkUrl'
    | 'contentWarning'
    | 'extensionLib'
    | 'extensionStore'
    | 'hasUpdate'
    | 'iconUrl'
    | 'isInstalled'
    | 'isNsfw'
    | 'isObsolete'
    | 'jarUrl'
    | 'lang'
    | 'name'
    | 'pkgName'
    | 'repo'
    | 'source'
    | 'storeIndexUrl'
    | 'versionCode'
    | 'versionCodeLong'
    | 'versionName'
    | ExtensionTypeKeySpecifier
)[];
export type ExtensionTypeFieldPolicy = {
    apkName?: FieldPolicy<any> | FieldReadFunction<any>;
    apkUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    contentWarning?: FieldPolicy<any> | FieldReadFunction<any>;
    extensionLib?: FieldPolicy<any> | FieldReadFunction<any>;
    extensionStore?: FieldPolicy<any> | FieldReadFunction<any>;
    hasUpdate?: FieldPolicy<any> | FieldReadFunction<any>;
    iconUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    isInstalled?: FieldPolicy<any> | FieldReadFunction<any>;
    isNsfw?: FieldPolicy<any> | FieldReadFunction<any>;
    isObsolete?: FieldPolicy<any> | FieldReadFunction<any>;
    jarUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    lang?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    pkgName?: FieldPolicy<any> | FieldReadFunction<any>;
    repo?: FieldPolicy<any> | FieldReadFunction<any>;
    source?: FieldPolicy<any> | FieldReadFunction<any>;
    storeIndexUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    versionCode?: FieldPolicy<any> | FieldReadFunction<any>;
    versionCodeLong?: FieldPolicy<any> | FieldReadFunction<any>;
    versionName?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FetchChapterPagesPayloadKeySpecifier = (
    | 'chapter'
    | 'clientMutationId'
    | 'pages'
    | 'syncConflict'
    | FetchChapterPagesPayloadKeySpecifier
)[];
export type FetchChapterPagesPayloadFieldPolicy = {
    chapter?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    pages?: FieldPolicy<any> | FieldReadFunction<any>;
    syncConflict?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FetchChaptersPayloadKeySpecifier = ('chapters' | 'clientMutationId' | FetchChaptersPayloadKeySpecifier)[];
export type FetchChaptersPayloadFieldPolicy = {
    chapters?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FetchExtensionsPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'extensionStores'
    | 'extensions'
    | FetchExtensionsPayloadKeySpecifier
)[];
export type FetchExtensionsPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    extensionStores?: FieldPolicy<any> | FieldReadFunction<any>;
    extensions?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FetchMangaAndChaptersPayloadKeySpecifier = (
    | 'chapters'
    | 'clientMutationId'
    | 'manga'
    | FetchMangaAndChaptersPayloadKeySpecifier
)[];
export type FetchMangaAndChaptersPayloadFieldPolicy = {
    chapters?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    manga?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FetchMangaPayloadKeySpecifier = ('clientMutationId' | 'manga' | FetchMangaPayloadKeySpecifier)[];
export type FetchMangaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    manga?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FetchSourceMangaPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'hasNextPage'
    | 'mangas'
    | FetchSourceMangaPayloadKeySpecifier
)[];
export type FetchSourceMangaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>;
    mangas?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FetchTrackPayloadKeySpecifier = ('clientMutationId' | 'trackRecord' | FetchTrackPayloadKeySpecifier)[];
export type FetchTrackPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    trackRecord?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkAutoMergeGroupTypeKeySpecifier = (
    | 'bucket'
    | 'members'
    | 'pairs'
    | 'reasons'
    | 'recommendedMode'
    | 'score'
    | 'suggestedTitle'
    | 'warnings'
    | ForkAutoMergeGroupTypeKeySpecifier
)[];
export type ForkAutoMergeGroupTypeFieldPolicy = {
    bucket?: FieldPolicy<any> | FieldReadFunction<any>;
    members?: FieldPolicy<any> | FieldReadFunction<any>;
    pairs?: FieldPolicy<any> | FieldReadFunction<any>;
    reasons?: FieldPolicy<any> | FieldReadFunction<any>;
    recommendedMode?: FieldPolicy<any> | FieldReadFunction<any>;
    score?: FieldPolicy<any> | FieldReadFunction<any>;
    suggestedTitle?: FieldPolicy<any> | FieldReadFunction<any>;
    warnings?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkAutoMergeMemberTypeKeySpecifier = (
    | 'chapterCount'
    | 'lastChapter'
    | 'mangaId'
    | 'ordinal'
    | 'sourceId'
    | 'suggestedOffset'
    | 'thumbnailUrl'
    | 'thumbnailUrlLastFetched'
    | 'title'
    | ForkAutoMergeMemberTypeKeySpecifier
)[];
export type ForkAutoMergeMemberTypeFieldPolicy = {
    chapterCount?: FieldPolicy<any> | FieldReadFunction<any>;
    lastChapter?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    ordinal?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceId?: FieldPolicy<any> | FieldReadFunction<any>;
    suggestedOffset?: FieldPolicy<any> | FieldReadFunction<any>;
    thumbnailUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    thumbnailUrlLastFetched?: FieldPolicy<any> | FieldReadFunction<any>;
    title?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkAutoMergePairTypeKeySpecifier = (
    | 'mangaIdA'
    | 'mangaIdB'
    | 'score'
    | ForkAutoMergePairTypeKeySpecifier
)[];
export type ForkAutoMergePairTypeFieldPolicy = {
    mangaIdA?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaIdB?: FieldPolicy<any> | FieldReadFunction<any>;
    score?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkAutoMergePlanTypeKeySpecifier = ('families' | 'groups' | 'stats' | ForkAutoMergePlanTypeKeySpecifier)[];
export type ForkAutoMergePlanTypeFieldPolicy = {
    families?: FieldPolicy<any> | FieldReadFunction<any>;
    groups?: FieldPolicy<any> | FieldReadFunction<any>;
    stats?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkAutoMergeStatsTypeKeySpecifier = (
    | 'algorithmVersion'
    | 'borderlineGroups'
    | 'candidatePairs'
    | 'durationMs'
    | 'families'
    | 'libraryCount'
    | 'likelyGroups'
    | 'scoredPairs'
    | 'strongGroups'
    | ForkAutoMergeStatsTypeKeySpecifier
)[];
export type ForkAutoMergeStatsTypeFieldPolicy = {
    algorithmVersion?: FieldPolicy<any> | FieldReadFunction<any>;
    borderlineGroups?: FieldPolicy<any> | FieldReadFunction<any>;
    candidatePairs?: FieldPolicy<any> | FieldReadFunction<any>;
    durationMs?: FieldPolicy<any> | FieldReadFunction<any>;
    families?: FieldPolicy<any> | FieldReadFunction<any>;
    libraryCount?: FieldPolicy<any> | FieldReadFunction<any>;
    likelyGroups?: FieldPolicy<any> | FieldReadFunction<any>;
    scoredPairs?: FieldPolicy<any> | FieldReadFunction<any>;
    strongGroups?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkBatchMergeResultTypeKeySpecifier = (
    | 'errorCode'
    | 'errorMessage'
    | 'index'
    | 'mergedMangaId'
    | 'ok'
    | ForkBatchMergeResultTypeKeySpecifier
)[];
export type ForkBatchMergeResultTypeFieldPolicy = {
    errorCode?: FieldPolicy<any> | FieldReadFunction<any>;
    errorMessage?: FieldPolicy<any> | FieldReadFunction<any>;
    index?: FieldPolicy<any> | FieldReadFunction<any>;
    mergedMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    ok?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkChapterFilterTypeKeySpecifier = (
    | 'bookmarked'
    | 'downloaded'
    | 'read'
    | ForkChapterFilterTypeKeySpecifier
)[];
export type ForkChapterFilterTypeFieldPolicy = {
    bookmarked?: FieldPolicy<any> | FieldReadFunction<any>;
    downloaded?: FieldPolicy<any> | FieldReadFunction<any>;
    read?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkChapterLinkTypeKeySpecifier = (
    | 'entryKey'
    | 'fallbackSourceMangaIds'
    | 'kind'
    | 'mergedChapterId'
    | 'originalName'
    | 'originalNumber'
    | 'originalScanlator'
    | 'pageEnd'
    | 'pageStart'
    | 'sourceChapterId'
    | 'sourceDownloaded'
    | 'sourceMangaId'
    | 'status'
    | ForkChapterLinkTypeKeySpecifier
)[];
export type ForkChapterLinkTypeFieldPolicy = {
    entryKey?: FieldPolicy<any> | FieldReadFunction<any>;
    fallbackSourceMangaIds?: FieldPolicy<any> | FieldReadFunction<any>;
    kind?: FieldPolicy<any> | FieldReadFunction<any>;
    mergedChapterId?: FieldPolicy<any> | FieldReadFunction<any>;
    originalName?: FieldPolicy<any> | FieldReadFunction<any>;
    originalNumber?: FieldPolicy<any> | FieldReadFunction<any>;
    originalScanlator?: FieldPolicy<any> | FieldReadFunction<any>;
    pageEnd?: FieldPolicy<any> | FieldReadFunction<any>;
    pageStart?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceChapterId?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceDownloaded?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkCountPayloadKeySpecifier = ('clientMutationId' | 'count' | ForkCountPayloadKeySpecifier)[];
export type ForkCountPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    count?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkDoctorCountTypeKeySpecifier = ('code' | 'count' | ForkDoctorCountTypeKeySpecifier)[];
export type ForkDoctorCountTypeFieldPolicy = {
    code?: FieldPolicy<any> | FieldReadFunction<any>;
    count?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkDoctorIssueTypeKeySpecifier = (
    | 'chapterId'
    | 'code'
    | 'detail'
    | 'groupId'
    | 'mangaId'
    | 'repairable'
    | ForkDoctorIssueTypeKeySpecifier
)[];
export type ForkDoctorIssueTypeFieldPolicy = {
    chapterId?: FieldPolicy<any> | FieldReadFunction<any>;
    code?: FieldPolicy<any> | FieldReadFunction<any>;
    detail?: FieldPolicy<any> | FieldReadFunction<any>;
    groupId?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    repairable?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkDoctorReportTypeKeySpecifier = (
    | 'counts'
    | 'createdAt'
    | 'dryRun'
    | 'issues'
    | 'repaired'
    | ForkDoctorReportTypeKeySpecifier
)[];
export type ForkDoctorReportTypeFieldPolicy = {
    counts?: FieldPolicy<any> | FieldReadFunction<any>;
    createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
    dryRun?: FieldPolicy<any> | FieldReadFunction<any>;
    issues?: FieldPolicy<any> | FieldReadFunction<any>;
    repaired?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkDuplicateCandidateTypeKeySpecifier = (
    | 'breakdown'
    | 'mangaIdA'
    | 'mangaIdB'
    | 'relation'
    | 'score'
    | 'sequelBlocked'
    | 'strong'
    | ForkDuplicateCandidateTypeKeySpecifier
)[];
export type ForkDuplicateCandidateTypeFieldPolicy = {
    breakdown?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaIdA?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaIdB?: FieldPolicy<any> | FieldReadFunction<any>;
    relation?: FieldPolicy<any> | FieldReadFunction<any>;
    score?: FieldPolicy<any> | FieldReadFunction<any>;
    sequelBlocked?: FieldPolicy<any> | FieldReadFunction<any>;
    strong?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkDuplicateSignalTypeKeySpecifier = (
    | 'signal'
    | 'similarity'
    | 'weight'
    | ForkDuplicateSignalTypeKeySpecifier
)[];
export type ForkDuplicateSignalTypeFieldPolicy = {
    signal?: FieldPolicy<any> | FieldReadFunction<any>;
    similarity?: FieldPolicy<any> | FieldReadFunction<any>;
    weight?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkJournalEntryTypeKeySpecifier = (
    | 'createdAt'
    | 'errorMessage'
    | 'groupId'
    | 'id'
    | 'mangaId'
    | 'operation'
    | 'reversible'
    | 'state'
    | 'undoneAt'
    | ForkJournalEntryTypeKeySpecifier
)[];
export type ForkJournalEntryTypeFieldPolicy = {
    createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
    errorMessage?: FieldPolicy<any> | FieldReadFunction<any>;
    groupId?: FieldPolicy<any> | FieldReadFunction<any>;
    id?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    operation?: FieldPolicy<any> | FieldReadFunction<any>;
    reversible?: FieldPolicy<any> | FieldReadFunction<any>;
    state?: FieldPolicy<any> | FieldReadFunction<any>;
    undoneAt?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkJournalPayloadKeySpecifier = ('clientMutationId' | 'journalId' | ForkJournalPayloadKeySpecifier)[];
export type ForkJournalPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    journalId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkLifecyclePreviewTypeKeySpecifier = (
    | 'action'
    | 'materializedFilesDeleted'
    | 'sourceFilesDeleted'
    | 'sourceImpact'
    | 'sourceRowsDeleted'
    | 'sourcesRestored'
    | 'targetState'
    | 'virtualChaptersRemoved'
    | 'writesProgressBack'
    | ForkLifecyclePreviewTypeKeySpecifier
)[];
export type ForkLifecyclePreviewTypeFieldPolicy = {
    action?: FieldPolicy<any> | FieldReadFunction<any>;
    materializedFilesDeleted?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceFilesDeleted?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceImpact?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceRowsDeleted?: FieldPolicy<any> | FieldReadFunction<any>;
    sourcesRestored?: FieldPolicy<any> | FieldReadFunction<any>;
    targetState?: FieldPolicy<any> | FieldReadFunction<any>;
    virtualChaptersRemoved?: FieldPolicy<any> | FieldReadFunction<any>;
    writesProgressBack?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkLifecycleResultTypeKeySpecifier = (
    | 'journalId'
    | 'progressWrittenBack'
    | ForkLifecycleResultTypeKeySpecifier
)[];
export type ForkLifecycleResultTypeFieldPolicy = {
    journalId?: FieldPolicy<any> | FieldReadFunction<any>;
    progressWrittenBack?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkMangaStateTypeKeySpecifier = (
    | 'isMerged'
    | 'mangaId'
    | 'mergedIntoMangaId'
    | 'state'
    | ForkMangaStateTypeKeySpecifier
)[];
export type ForkMangaStateTypeFieldPolicy = {
    isMerged?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    mergedIntoMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    state?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkMergeInfoTypeKeySpecifier = (
    | 'chapterLinks'
    | 'coverSourceMangaId'
    | 'excludedEntryKeys'
    | 'groupId'
    | 'mergedMangaId'
    | 'mode'
    | 'partDefinitions'
    | 'progressSyncStatus'
    | 'sources'
    | ForkMergeInfoTypeKeySpecifier
)[];
export type ForkMergeInfoTypeFieldPolicy = {
    chapterLinks?: FieldPolicy<any> | FieldReadFunction<any>;
    coverSourceMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    excludedEntryKeys?: FieldPolicy<any> | FieldReadFunction<any>;
    groupId?: FieldPolicy<any> | FieldReadFunction<any>;
    mergedMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    mode?: FieldPolicy<any> | FieldReadFunction<any>;
    partDefinitions?: FieldPolicy<any> | FieldReadFunction<any>;
    progressSyncStatus?: FieldPolicy<any> | FieldReadFunction<any>;
    sources?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkMergePlanEntryTypeKeySpecifier = (
    | 'entryKey'
    | 'fallbackSourceMangaIds'
    | 'kind'
    | 'name'
    | 'needsManualChoice'
    | 'number'
    | 'scanlator'
    | 'sourceChapterId'
    | 'sourceMangaId'
    | ForkMergePlanEntryTypeKeySpecifier
)[];
export type ForkMergePlanEntryTypeFieldPolicy = {
    entryKey?: FieldPolicy<any> | FieldReadFunction<any>;
    fallbackSourceMangaIds?: FieldPolicy<any> | FieldReadFunction<any>;
    kind?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    needsManualChoice?: FieldPolicy<any> | FieldReadFunction<any>;
    number?: FieldPolicy<any> | FieldReadFunction<any>;
    scanlator?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceChapterId?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkMergePresetTypeKeySpecifier = (
    | 'chapterFilter'
    | 'chapterOrder'
    | 'dedupeStrategy'
    | 'keepFirstMangaChapters'
    | 'name'
    | 'offlineMode'
    | 'onlyMissingFromLaterSources'
    | ForkMergePresetTypeKeySpecifier
)[];
export type ForkMergePresetTypeFieldPolicy = {
    chapterFilter?: FieldPolicy<any> | FieldReadFunction<any>;
    chapterOrder?: FieldPolicy<any> | FieldReadFunction<any>;
    dedupeStrategy?: FieldPolicy<any> | FieldReadFunction<any>;
    keepFirstMangaChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    offlineMode?: FieldPolicy<any> | FieldReadFunction<any>;
    onlyMissingFromLaterSources?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkMergePreviewTypeKeySpecifier = (
    | 'chapterCount'
    | 'conflicts'
    | 'entries'
    | 'excludedEntryKeys'
    | 'gaps'
    | 'offsets'
    | 'sources'
    | 'warnings'
    | ForkMergePreviewTypeKeySpecifier
)[];
export type ForkMergePreviewTypeFieldPolicy = {
    chapterCount?: FieldPolicy<any> | FieldReadFunction<any>;
    conflicts?: FieldPolicy<any> | FieldReadFunction<any>;
    entries?: FieldPolicy<any> | FieldReadFunction<any>;
    excludedEntryKeys?: FieldPolicy<any> | FieldReadFunction<any>;
    gaps?: FieldPolicy<any> | FieldReadFunction<any>;
    offsets?: FieldPolicy<any> | FieldReadFunction<any>;
    sources?: FieldPolicy<any> | FieldReadFunction<any>;
    warnings?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkMergeResultTypeKeySpecifier = (
    | 'chapterCount'
    | 'chaptersAdded'
    | 'chaptersRemoved'
    | 'chaptersUpdated'
    | 'groupId'
    | 'journalId'
    | 'mergedMangaId'
    | 'warnings'
    | ForkMergeResultTypeKeySpecifier
)[];
export type ForkMergeResultTypeFieldPolicy = {
    chapterCount?: FieldPolicy<any> | FieldReadFunction<any>;
    chaptersAdded?: FieldPolicy<any> | FieldReadFunction<any>;
    chaptersRemoved?: FieldPolicy<any> | FieldReadFunction<any>;
    chaptersUpdated?: FieldPolicy<any> | FieldReadFunction<any>;
    groupId?: FieldPolicy<any> | FieldReadFunction<any>;
    journalId?: FieldPolicy<any> | FieldReadFunction<any>;
    mergedMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    warnings?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkMergeSourceTypeKeySpecifier = (
    | 'enabled'
    | 'offset'
    | 'rank'
    | 'sourceId'
    | 'sourceMangaId'
    | 'state'
    | 'thumbnailUrl'
    | 'thumbnailUrlLastFetched'
    | 'title'
    | ForkMergeSourceTypeKeySpecifier
)[];
export type ForkMergeSourceTypeFieldPolicy = {
    enabled?: FieldPolicy<any> | FieldReadFunction<any>;
    offset?: FieldPolicy<any> | FieldReadFunction<any>;
    rank?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceId?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    state?: FieldPolicy<any> | FieldReadFunction<any>;
    thumbnailUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    thumbnailUrlLastFetched?: FieldPolicy<any> | FieldReadFunction<any>;
    title?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkMergeUpdateResultTypeKeySpecifier = (
    | 'chapterCount'
    | 'chaptersAdded'
    | 'chaptersRemoved'
    | 'flaggedForReview'
    | 'mergedMangaId'
    | 'sources'
    | ForkMergeUpdateResultTypeKeySpecifier
)[];
export type ForkMergeUpdateResultTypeFieldPolicy = {
    chapterCount?: FieldPolicy<any> | FieldReadFunction<any>;
    chaptersAdded?: FieldPolicy<any> | FieldReadFunction<any>;
    chaptersRemoved?: FieldPolicy<any> | FieldReadFunction<any>;
    flaggedForReview?: FieldPolicy<any> | FieldReadFunction<any>;
    mergedMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    sources?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkMigrationCheckTypeKeySpecifier = (
    | 'allowed'
    | 'mangaId'
    | 'reason'
    | ForkMigrationCheckTypeKeySpecifier
)[];
export type ForkMigrationCheckTypeFieldPolicy = {
    allowed?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    reason?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkPartDefinitionTypeKeySpecifier = (
    | 'key'
    | 'name'
    | 'number'
    | 'pageCount'
    | 'sourceChapterIds'
    | ForkPartDefinitionTypeKeySpecifier
)[];
export type ForkPartDefinitionTypeFieldPolicy = {
    key?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    number?: FieldPolicy<any> | FieldReadFunction<any>;
    pageCount?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceChapterIds?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkPlanConflictTypeKeySpecifier = (
    | 'chapterNumber'
    | 'duplicateChapterIds'
    | 'keptChapterId'
    | ForkPlanConflictTypeKeySpecifier
)[];
export type ForkPlanConflictTypeFieldPolicy = {
    chapterNumber?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicateChapterIds?: FieldPolicy<any> | FieldReadFunction<any>;
    keptChapterId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkPlanGapTypeKeySpecifier = (
    | 'afterChapterNumber'
    | 'beforeChapterNumber'
    | ForkPlanGapTypeKeySpecifier
)[];
export type ForkPlanGapTypeFieldPolicy = {
    afterChapterNumber?: FieldPolicy<any> | FieldReadFunction<any>;
    beforeChapterNumber?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkPreviewSourceTypeKeySpecifier = (
    | 'chapterCount'
    | 'sourceId'
    | 'sourceMangaId'
    | 'thumbnailUrl'
    | 'thumbnailUrlLastFetched'
    | 'title'
    | ForkPreviewSourceTypeKeySpecifier
)[];
export type ForkPreviewSourceTypeFieldPolicy = {
    chapterCount?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceId?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    thumbnailUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    thumbnailUrlLastFetched?: FieldPolicy<any> | FieldReadFunction<any>;
    title?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkPurgePreviewTypeKeySpecifier = (
    | 'expiresAt'
    | 'libraryRemovals'
    | 'mangaIds'
    | 'mergedMangaRows'
    | 'nonce'
    | 'sourceFilesDeleted'
    | 'sourceRowsDeleted'
    | 'virtualChapterRows'
    | ForkPurgePreviewTypeKeySpecifier
)[];
export type ForkPurgePreviewTypeFieldPolicy = {
    expiresAt?: FieldPolicy<any> | FieldReadFunction<any>;
    libraryRemovals?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaIds?: FieldPolicy<any> | FieldReadFunction<any>;
    mergedMangaRows?: FieldPolicy<any> | FieldReadFunction<any>;
    nonce?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceFilesDeleted?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceRowsDeleted?: FieldPolicy<any> | FieldReadFunction<any>;
    virtualChapterRows?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkReconcilePayloadKeySpecifier = ('clientMutationId' | 'result' | ForkReconcilePayloadKeySpecifier)[];
export type ForkReconcilePayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    result?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkReconcileResultTypeKeySpecifier = (
    | 'chapterCount'
    | 'chaptersAdded'
    | 'chaptersRemoved'
    | 'chaptersUpdated'
    | ForkReconcileResultTypeKeySpecifier
)[];
export type ForkReconcileResultTypeFieldPolicy = {
    chapterCount?: FieldPolicy<any> | FieldReadFunction<any>;
    chaptersAdded?: FieldPolicy<any> | FieldReadFunction<any>;
    chaptersRemoved?: FieldPolicy<any> | FieldReadFunction<any>;
    chaptersUpdated?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkReindexOrphanTypeKeySpecifier = (
    | 'chapterIds'
    | 'mangaId'
    | 'match'
    | 'path'
    | ForkReindexOrphanTypeKeySpecifier
)[];
export type ForkReindexOrphanTypeFieldPolicy = {
    chapterIds?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    match?: FieldPolicy<any> | FieldReadFunction<any>;
    path?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkReindexReportTypeKeySpecifier = (
    | 'createdAt'
    | 'flaggedButMissing'
    | 'orphans'
    | 'presentButUnflagged'
    | 'skippedMergedManga'
    | ForkReindexReportTypeKeySpecifier
)[];
export type ForkReindexReportTypeFieldPolicy = {
    createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
    flaggedButMissing?: FieldPolicy<any> | FieldReadFunction<any>;
    orphans?: FieldPolicy<any> | FieldReadFunction<any>;
    presentButUnflagged?: FieldPolicy<any> | FieldReadFunction<any>;
    skippedMergedManga?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkSeriesFamilyMemberTypeKeySpecifier = (
    | 'defaultSelected'
    | 'member'
    | 'ordinal'
    | 'suggestedOffset'
    | ForkSeriesFamilyMemberTypeKeySpecifier
)[];
export type ForkSeriesFamilyMemberTypeFieldPolicy = {
    defaultSelected?: FieldPolicy<any> | FieldReadFunction<any>;
    member?: FieldPolicy<any> | FieldReadFunction<any>;
    ordinal?: FieldPolicy<any> | FieldReadFunction<any>;
    suggestedOffset?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkSeriesFamilyTypeKeySpecifier = (
    | 'matchedBy'
    | 'members'
    | 'recommendedMode'
    | 'title'
    | 'warnings'
    | ForkSeriesFamilyTypeKeySpecifier
)[];
export type ForkSeriesFamilyTypeFieldPolicy = {
    matchedBy?: FieldPolicy<any> | FieldReadFunction<any>;
    members?: FieldPolicy<any> | FieldReadFunction<any>;
    recommendedMode?: FieldPolicy<any> | FieldReadFunction<any>;
    title?: FieldPolicy<any> | FieldReadFunction<any>;
    warnings?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkSourceOffsetTypeKeySpecifier = ('offset' | 'sourceMangaId' | ForkSourceOffsetTypeKeySpecifier)[];
export type ForkSourceOffsetTypeFieldPolicy = {
    offset?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkSourceUpdateResultTypeKeySpecifier = (
    | 'error'
    | 'ok'
    | 'sourceMangaId'
    | ForkSourceUpdateResultTypeKeySpecifier
)[];
export type ForkSourceUpdateResultTypeFieldPolicy = {
    error?: FieldPolicy<any> | FieldReadFunction<any>;
    ok?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkTimeClearResultTypeKeySpecifier = (
    | 'count'
    | 'dryRun'
    | 'from'
    | 'journalId'
    | 'kind'
    | 'to'
    | ForkTimeClearResultTypeKeySpecifier
)[];
export type ForkTimeClearResultTypeFieldPolicy = {
    count?: FieldPolicy<any> | FieldReadFunction<any>;
    dryRun?: FieldPolicy<any> | FieldReadFunction<any>;
    from?: FieldPolicy<any> | FieldReadFunction<any>;
    journalId?: FieldPolicy<any> | FieldReadFunction<any>;
    kind?: FieldPolicy<any> | FieldReadFunction<any>;
    to?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkTimeClearStatusTypeKeySpecifier = (
    | 'kind'
    | 'lastAutoClearAt'
    | 'lastAutoClearCount'
    | 'lastAutoClearJournalId'
    | 'pausedSince'
    | ForkTimeClearStatusTypeKeySpecifier
)[];
export type ForkTimeClearStatusTypeFieldPolicy = {
    kind?: FieldPolicy<any> | FieldReadFunction<any>;
    lastAutoClearAt?: FieldPolicy<any> | FieldReadFunction<any>;
    lastAutoClearCount?: FieldPolicy<any> | FieldReadFunction<any>;
    lastAutoClearJournalId?: FieldPolicy<any> | FieldReadFunction<any>;
    pausedSince?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ForkTrashItemTypeKeySpecifier = (
    | 'isMerged'
    | 'mangaId'
    | 'ownerGroupId'
    | 'purgeAfter'
    | 'reason'
    | 'removedAt'
    | 'title'
    | ForkTrashItemTypeKeySpecifier
)[];
export type ForkTrashItemTypeFieldPolicy = {
    isMerged?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    ownerGroupId?: FieldPolicy<any> | FieldReadFunction<any>;
    purgeAfter?: FieldPolicy<any> | FieldReadFunction<any>;
    reason?: FieldPolicy<any> | FieldReadFunction<any>;
    removedAt?: FieldPolicy<any> | FieldReadFunction<any>;
    title?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GlobalMetaNodeListKeySpecifier = (
    | 'edges'
    | 'nodes'
    | 'pageInfo'
    | 'totalCount'
    | GlobalMetaNodeListKeySpecifier
)[];
export type GlobalMetaNodeListFieldPolicy = {
    edges?: FieldPolicy<any> | FieldReadFunction<any>;
    nodes?: FieldPolicy<any> | FieldReadFunction<any>;
    pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GlobalMetaTypeKeySpecifier = ('key' | 'value' | GlobalMetaTypeKeySpecifier)[];
export type GlobalMetaTypeFieldPolicy = {
    key?: FieldPolicy<any> | FieldReadFunction<any>;
    value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GroupFilterKeySpecifier = ('filters' | 'name' | GroupFilterKeySpecifier)[];
export type GroupFilterFieldPolicy = {
    filters?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type HeaderFilterKeySpecifier = ('name' | HeaderFilterKeySpecifier)[];
export type HeaderFilterFieldPolicy = {
    name?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type InstallExternalExtensionPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'extension'
    | InstallExternalExtensionPayloadKeySpecifier
)[];
export type InstallExternalExtensionPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    extension?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type JvmInfoKeySpecifier = ('javaVersion' | 'vmName' | 'vmVendor' | 'vmVersion' | JvmInfoKeySpecifier)[];
export type JvmInfoFieldPolicy = {
    javaVersion?: FieldPolicy<any> | FieldReadFunction<any>;
    vmName?: FieldPolicy<any> | FieldReadFunction<any>;
    vmVendor?: FieldPolicy<any> | FieldReadFunction<any>;
    vmVersion?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type KoSyncConnectPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'message'
    | 'status'
    | KoSyncConnectPayloadKeySpecifier
)[];
export type KoSyncConnectPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    message?: FieldPolicy<any> | FieldReadFunction<any>;
    status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type KoSyncStatusPayloadKeySpecifier = (
    | 'isLoggedIn'
    | 'serverAddress'
    | 'username'
    | KoSyncStatusPayloadKeySpecifier
)[];
export type KoSyncStatusPayloadFieldPolicy = {
    isLoggedIn?: FieldPolicy<any> | FieldReadFunction<any>;
    serverAddress?: FieldPolicy<any> | FieldReadFunction<any>;
    username?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LastUpdateTimestampPayloadKeySpecifier = ('timestamp' | LastUpdateTimestampPayloadKeySpecifier)[];
export type LastUpdateTimestampPayloadFieldPolicy = {
    timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LibraryUpdateStatusKeySpecifier = (
    | 'categoryUpdates'
    | 'jobsInfo'
    | 'mangaUpdates'
    | LibraryUpdateStatusKeySpecifier
)[];
export type LibraryUpdateStatusFieldPolicy = {
    categoryUpdates?: FieldPolicy<any> | FieldReadFunction<any>;
    jobsInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaUpdates?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LifecycleActionPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'preview'
    | 'result'
    | LifecycleActionPayloadKeySpecifier
)[];
export type LifecycleActionPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    preview?: FieldPolicy<any> | FieldReadFunction<any>;
    result?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ListPreferenceKeySpecifier = (
    | 'currentValue'
    | 'default'
    | 'enabled'
    | 'entries'
    | 'entryValues'
    | 'key'
    | 'summary'
    | 'title'
    | 'visible'
    | ListPreferenceKeySpecifier
)[];
export type ListPreferenceFieldPolicy = {
    currentValue?: FieldPolicy<any> | FieldReadFunction<any>;
    default?: FieldPolicy<any> | FieldReadFunction<any>;
    enabled?: FieldPolicy<any> | FieldReadFunction<any>;
    entries?: FieldPolicy<any> | FieldReadFunction<any>;
    entryValues?: FieldPolicy<any> | FieldReadFunction<any>;
    key?: FieldPolicy<any> | FieldReadFunction<any>;
    summary?: FieldPolicy<any> | FieldReadFunction<any>;
    title?: FieldPolicy<any> | FieldReadFunction<any>;
    visible?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoginPayloadKeySpecifier = (
    | 'accessToken'
    | 'clientMutationId'
    | 'refreshToken'
    | LoginPayloadKeySpecifier
)[];
export type LoginPayloadFieldPolicy = {
    accessToken?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    refreshToken?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoginTrackerCredentialsPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'isLoggedIn'
    | 'tracker'
    | LoginTrackerCredentialsPayloadKeySpecifier
)[];
export type LoginTrackerCredentialsPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    isLoggedIn?: FieldPolicy<any> | FieldReadFunction<any>;
    tracker?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoginTrackerOAuthPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'isLoggedIn'
    | 'tracker'
    | LoginTrackerOAuthPayloadKeySpecifier
)[];
export type LoginTrackerOAuthPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    isLoggedIn?: FieldPolicy<any> | FieldReadFunction<any>;
    tracker?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LogoutKoSyncAccountPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'status'
    | LogoutKoSyncAccountPayloadKeySpecifier
)[];
export type LogoutKoSyncAccountPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LogoutTrackerPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'isLoggedIn'
    | 'tracker'
    | LogoutTrackerPayloadKeySpecifier
)[];
export type LogoutTrackerPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    isLoggedIn?: FieldPolicy<any> | FieldReadFunction<any>;
    tracker?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MangaEdgeKeySpecifier = ('cursor' | 'node' | MangaEdgeKeySpecifier)[];
export type MangaEdgeFieldPolicy = {
    cursor?: FieldPolicy<any> | FieldReadFunction<any>;
    node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MangaMetaTypeKeySpecifier = ('key' | 'manga' | 'mangaId' | 'value' | MangaMetaTypeKeySpecifier)[];
export type MangaMetaTypeFieldPolicy = {
    key?: FieldPolicy<any> | FieldReadFunction<any>;
    manga?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MangaNodeListKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | 'totalCount' | MangaNodeListKeySpecifier)[];
export type MangaNodeListFieldPolicy = {
    edges?: FieldPolicy<any> | FieldReadFunction<any>;
    nodes?: FieldPolicy<any> | FieldReadFunction<any>;
    pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MangaTypeKeySpecifier = (
    | 'age'
    | 'artist'
    | 'author'
    | 'bookmarkCount'
    | 'categories'
    | 'chapters'
    | 'chaptersAge'
    | 'chaptersLastFetchedAt'
    | 'description'
    | 'downloadCount'
    | 'firstUnreadChapter'
    | 'genre'
    | 'hasDuplicateChapters'
    | 'highestNumberedChapter'
    | 'id'
    | 'inLibrary'
    | 'inLibraryAt'
    | 'initialized'
    | 'lastFetchedAt'
    | 'lastReadChapter'
    | 'latestFetchedChapter'
    | 'latestReadChapter'
    | 'latestUploadedChapter'
    | 'meta'
    | 'realUrl'
    | 'source'
    | 'sourceId'
    | 'status'
    | 'thumbnailUrl'
    | 'thumbnailUrlLastFetched'
    | 'title'
    | 'trackRecords'
    | 'unreadCount'
    | 'updateStrategy'
    | 'url'
    | MangaTypeKeySpecifier
)[];
export type MangaTypeFieldPolicy = {
    age?: FieldPolicy<any> | FieldReadFunction<any>;
    artist?: FieldPolicy<any> | FieldReadFunction<any>;
    author?: FieldPolicy<any> | FieldReadFunction<any>;
    bookmarkCount?: FieldPolicy<any> | FieldReadFunction<any>;
    categories?: FieldPolicy<any> | FieldReadFunction<any>;
    chapters?: FieldPolicy<any> | FieldReadFunction<any>;
    chaptersAge?: FieldPolicy<any> | FieldReadFunction<any>;
    chaptersLastFetchedAt?: FieldPolicy<any> | FieldReadFunction<any>;
    description?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadCount?: FieldPolicy<any> | FieldReadFunction<any>;
    firstUnreadChapter?: FieldPolicy<any> | FieldReadFunction<any>;
    genre?: FieldPolicy<any> | FieldReadFunction<any>;
    hasDuplicateChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    highestNumberedChapter?: FieldPolicy<any> | FieldReadFunction<any>;
    id?: FieldPolicy<any> | FieldReadFunction<any>;
    inLibrary?: FieldPolicy<any> | FieldReadFunction<any>;
    inLibraryAt?: FieldPolicy<any> | FieldReadFunction<any>;
    initialized?: FieldPolicy<any> | FieldReadFunction<any>;
    lastFetchedAt?: FieldPolicy<any> | FieldReadFunction<any>;
    lastReadChapter?: FieldPolicy<any> | FieldReadFunction<any>;
    latestFetchedChapter?: FieldPolicy<any> | FieldReadFunction<any>;
    latestReadChapter?: FieldPolicy<any> | FieldReadFunction<any>;
    latestUploadedChapter?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
    realUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    source?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceId?: FieldPolicy<any> | FieldReadFunction<any>;
    status?: FieldPolicy<any> | FieldReadFunction<any>;
    thumbnailUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    thumbnailUrlLastFetched?: FieldPolicy<any> | FieldReadFunction<any>;
    title?: FieldPolicy<any> | FieldReadFunction<any>;
    trackRecords?: FieldPolicy<any> | FieldReadFunction<any>;
    unreadCount?: FieldPolicy<any> | FieldReadFunction<any>;
    updateStrategy?: FieldPolicy<any> | FieldReadFunction<any>;
    url?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MangaUpdateTypeKeySpecifier = ('manga' | 'status' | MangaUpdateTypeKeySpecifier)[];
export type MangaUpdateTypeFieldPolicy = {
    manga?: FieldPolicy<any> | FieldReadFunction<any>;
    status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MergeHealthIssueTypeKeySpecifier = (
    | 'chapterId'
    | 'code'
    | 'mangaId'
    | 'message'
    | 'repairable'
    | 'severity'
    | 'sourceChapterId'
    | 'sourceMangaId'
    | MergeHealthIssueTypeKeySpecifier
)[];
export type MergeHealthIssueTypeFieldPolicy = {
    chapterId?: FieldPolicy<any> | FieldReadFunction<any>;
    code?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    message?: FieldPolicy<any> | FieldReadFunction<any>;
    repairable?: FieldPolicy<any> | FieldReadFunction<any>;
    severity?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceChapterId?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MergeHealthPayloadKeySpecifier = ('clientMutationId' | 'result' | MergeHealthPayloadKeySpecifier)[];
export type MergeHealthPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    result?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MergeHealthResultTypeKeySpecifier = (
    | 'issues'
    | 'mergedMangaId'
    | 'ok'
    | 'repaired'
    | MergeHealthResultTypeKeySpecifier
)[];
export type MergeHealthResultTypeFieldPolicy = {
    issues?: FieldPolicy<any> | FieldReadFunction<any>;
    mergedMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    ok?: FieldPolicy<any> | FieldReadFunction<any>;
    repaired?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MergeProgressTypeKeySpecifier = (
    | 'done'
    | 'mergedMangaId'
    | 'message'
    | 'stage'
    | 'total'
    | MergeProgressTypeKeySpecifier
)[];
export type MergeProgressTypeFieldPolicy = {
    done?: FieldPolicy<any> | FieldReadFunction<any>;
    mergedMangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    message?: FieldPolicy<any> | FieldReadFunction<any>;
    stage?: FieldPolicy<any> | FieldReadFunction<any>;
    total?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MetaEdgeKeySpecifier = ('cursor' | 'node' | MetaEdgeKeySpecifier)[];
export type MetaEdgeFieldPolicy = {
    cursor?: FieldPolicy<any> | FieldReadFunction<any>;
    node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MetaTypeKeySpecifier = ('key' | 'value' | MetaTypeKeySpecifier)[];
export type MetaTypeFieldPolicy = {
    key?: FieldPolicy<any> | FieldReadFunction<any>;
    value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MultiSelectListPreferenceKeySpecifier = (
    | 'currentValue'
    | 'default'
    | 'dialogMessage'
    | 'dialogTitle'
    | 'enabled'
    | 'entries'
    | 'entryValues'
    | 'key'
    | 'summary'
    | 'title'
    | 'visible'
    | MultiSelectListPreferenceKeySpecifier
)[];
export type MultiSelectListPreferenceFieldPolicy = {
    currentValue?: FieldPolicy<any> | FieldReadFunction<any>;
    default?: FieldPolicy<any> | FieldReadFunction<any>;
    dialogMessage?: FieldPolicy<any> | FieldReadFunction<any>;
    dialogTitle?: FieldPolicy<any> | FieldReadFunction<any>;
    enabled?: FieldPolicy<any> | FieldReadFunction<any>;
    entries?: FieldPolicy<any> | FieldReadFunction<any>;
    entryValues?: FieldPolicy<any> | FieldReadFunction<any>;
    key?: FieldPolicy<any> | FieldReadFunction<any>;
    summary?: FieldPolicy<any> | FieldReadFunction<any>;
    title?: FieldPolicy<any> | FieldReadFunction<any>;
    visible?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MutationKeySpecifier = (
    | 'addExtensionStore'
    | 'addMergeSource'
    | 'applyLifecycleAction'
    | 'bindTrack'
    | 'bindTrackRecord'
    | 'clearCachedImages'
    | 'clearCookiesAndCache'
    | 'clearDownloader'
    | 'clearTimeRange'
    | 'confirmPurge'
    | 'connectKoSyncAccount'
    | 'createBackup'
    | 'createCategory'
    | 'createMerge'
    | 'createMerges'
    | 'deleteCategory'
    | 'deleteCategoryMeta'
    | 'deleteCategoryMetas'
    | 'deleteChapterMeta'
    | 'deleteChapterMetas'
    | 'deleteDownloadedChapter'
    | 'deleteDownloadedChapters'
    | 'deleteGlobalMeta'
    | 'deleteGlobalMetas'
    | 'deleteMangaMeta'
    | 'deleteMangaMetas'
    | 'deleteMergePreset'
    | 'deleteSourceMeta'
    | 'deleteSourceMetas'
    | 'dequeueChapterDownload'
    | 'dequeueChapterDownloads'
    | 'doctorRun'
    | 'downloadMergedManga'
    | 'enqueueChapterDownload'
    | 'enqueueChapterDownloads'
    | 'fetchChapterPages'
    | 'fetchChapters'
    | 'fetchExtensions'
    | 'fetchManga'
    | 'fetchMangaAndChapters'
    | 'fetchSourceManga'
    | 'fetchTrack'
    | 'ignoreDuplicatePair'
    | 'installExternalExtension'
    | 'login'
    | 'loginTrackerCredentials'
    | 'loginTrackerOAuth'
    | 'logoutKoSyncAccount'
    | 'logoutTracker'
    | 'mergeHealth'
    | 'mergeMergedChapters'
    | 'pauseTimeClear'
    | 'previewPurge'
    | 'pullKoSyncProgress'
    | 'pushKoSyncProgress'
    | 'refreshDuplicateSignatures'
    | 'refreshLocalLibrary'
    | 'refreshMergedManga'
    | 'refreshToken'
    | 'reindexAdopt'
    | 'reindexFixFlags'
    | 'reindexScan'
    | 'removeChapterPartDefinition'
    | 'removeExtensionStore'
    | 'reorderChapterDownload'
    | 'reorderChapterDownloads'
    | 'reorderMergeSources'
    | 'reorderMergedChapters'
    | 'resetSettings'
    | 'resetWebUIUpdateStatus'
    | 'restoreBackup'
    | 'restoreFromTrash'
    | 'resumeTimeClear'
    | 'saveMergePreset'
    | 'setCategoryMeta'
    | 'setCategoryMetas'
    | 'setChapterMeta'
    | 'setChapterMetas'
    | 'setGlobalMeta'
    | 'setGlobalMetas'
    | 'setMangaMeta'
    | 'setMangaMetas'
    | 'setMergeCover'
    | 'setMergeEntry'
    | 'setMergeOffsets'
    | 'setMergeOptions'
    | 'setSettings'
    | 'setSourceMeta'
    | 'setSourceMetas'
    | 'splitMergedChapter'
    | 'splitSeries'
    | 'startDownloader'
    | 'startSync'
    | 'stopDownloader'
    | 'trackProgress'
    | 'unbindTrack'
    | 'undoForkOperation'
    | 'undoMergeChange'
    | 'undoReindexAdopt'
    | 'updateCategories'
    | 'updateCategory'
    | 'updateCategoryManga'
    | 'updateCategoryOrder'
    | 'updateChapter'
    | 'updateChapters'
    | 'updateExtension'
    | 'updateExtensions'
    | 'updateLibrary'
    | 'updateLibraryManga'
    | 'updateManga'
    | 'updateMangaCategories'
    | 'updateMangas'
    | 'updateMangasCategories'
    | 'updateSourcePreference'
    | 'updateStop'
    | 'updateTrack'
    | 'updateWebUI'
    | MutationKeySpecifier
)[];
export type MutationFieldPolicy = {
    addExtensionStore?: FieldPolicy<any> | FieldReadFunction<any>;
    addMergeSource?: FieldPolicy<any> | FieldReadFunction<any>;
    applyLifecycleAction?: FieldPolicy<any> | FieldReadFunction<any>;
    bindTrack?: FieldPolicy<any> | FieldReadFunction<any>;
    bindTrackRecord?: FieldPolicy<any> | FieldReadFunction<any>;
    clearCachedImages?: FieldPolicy<any> | FieldReadFunction<any>;
    clearCookiesAndCache?: FieldPolicy<any> | FieldReadFunction<any>;
    clearDownloader?: FieldPolicy<any> | FieldReadFunction<any>;
    clearTimeRange?: FieldPolicy<any> | FieldReadFunction<any>;
    confirmPurge?: FieldPolicy<any> | FieldReadFunction<any>;
    connectKoSyncAccount?: FieldPolicy<any> | FieldReadFunction<any>;
    createBackup?: FieldPolicy<any> | FieldReadFunction<any>;
    createCategory?: FieldPolicy<any> | FieldReadFunction<any>;
    createMerge?: FieldPolicy<any> | FieldReadFunction<any>;
    createMerges?: FieldPolicy<any> | FieldReadFunction<any>;
    deleteCategory?: FieldPolicy<any> | FieldReadFunction<any>;
    deleteCategoryMeta?: FieldPolicy<any> | FieldReadFunction<any>;
    deleteCategoryMetas?: FieldPolicy<any> | FieldReadFunction<any>;
    deleteChapterMeta?: FieldPolicy<any> | FieldReadFunction<any>;
    deleteChapterMetas?: FieldPolicy<any> | FieldReadFunction<any>;
    deleteDownloadedChapter?: FieldPolicy<any> | FieldReadFunction<any>;
    deleteDownloadedChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    deleteGlobalMeta?: FieldPolicy<any> | FieldReadFunction<any>;
    deleteGlobalMetas?: FieldPolicy<any> | FieldReadFunction<any>;
    deleteMangaMeta?: FieldPolicy<any> | FieldReadFunction<any>;
    deleteMangaMetas?: FieldPolicy<any> | FieldReadFunction<any>;
    deleteMergePreset?: FieldPolicy<any> | FieldReadFunction<any>;
    deleteSourceMeta?: FieldPolicy<any> | FieldReadFunction<any>;
    deleteSourceMetas?: FieldPolicy<any> | FieldReadFunction<any>;
    dequeueChapterDownload?: FieldPolicy<any> | FieldReadFunction<any>;
    dequeueChapterDownloads?: FieldPolicy<any> | FieldReadFunction<any>;
    doctorRun?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadMergedManga?: FieldPolicy<any> | FieldReadFunction<any>;
    enqueueChapterDownload?: FieldPolicy<any> | FieldReadFunction<any>;
    enqueueChapterDownloads?: FieldPolicy<any> | FieldReadFunction<any>;
    fetchChapterPages?: FieldPolicy<any> | FieldReadFunction<any>;
    fetchChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    fetchExtensions?: FieldPolicy<any> | FieldReadFunction<any>;
    fetchManga?: FieldPolicy<any> | FieldReadFunction<any>;
    fetchMangaAndChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    fetchSourceManga?: FieldPolicy<any> | FieldReadFunction<any>;
    fetchTrack?: FieldPolicy<any> | FieldReadFunction<any>;
    ignoreDuplicatePair?: FieldPolicy<any> | FieldReadFunction<any>;
    installExternalExtension?: FieldPolicy<any> | FieldReadFunction<any>;
    login?: FieldPolicy<any> | FieldReadFunction<any>;
    loginTrackerCredentials?: FieldPolicy<any> | FieldReadFunction<any>;
    loginTrackerOAuth?: FieldPolicy<any> | FieldReadFunction<any>;
    logoutKoSyncAccount?: FieldPolicy<any> | FieldReadFunction<any>;
    logoutTracker?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeHealth?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeMergedChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    pauseTimeClear?: FieldPolicy<any> | FieldReadFunction<any>;
    previewPurge?: FieldPolicy<any> | FieldReadFunction<any>;
    pullKoSyncProgress?: FieldPolicy<any> | FieldReadFunction<any>;
    pushKoSyncProgress?: FieldPolicy<any> | FieldReadFunction<any>;
    refreshDuplicateSignatures?: FieldPolicy<any> | FieldReadFunction<any>;
    refreshLocalLibrary?: FieldPolicy<any> | FieldReadFunction<any>;
    refreshMergedManga?: FieldPolicy<any> | FieldReadFunction<any>;
    refreshToken?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexAdopt?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexFixFlags?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexScan?: FieldPolicy<any> | FieldReadFunction<any>;
    removeChapterPartDefinition?: FieldPolicy<any> | FieldReadFunction<any>;
    removeExtensionStore?: FieldPolicy<any> | FieldReadFunction<any>;
    reorderChapterDownload?: FieldPolicy<any> | FieldReadFunction<any>;
    reorderChapterDownloads?: FieldPolicy<any> | FieldReadFunction<any>;
    reorderMergeSources?: FieldPolicy<any> | FieldReadFunction<any>;
    reorderMergedChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    resetSettings?: FieldPolicy<any> | FieldReadFunction<any>;
    resetWebUIUpdateStatus?: FieldPolicy<any> | FieldReadFunction<any>;
    restoreBackup?: FieldPolicy<any> | FieldReadFunction<any>;
    restoreFromTrash?: FieldPolicy<any> | FieldReadFunction<any>;
    resumeTimeClear?: FieldPolicy<any> | FieldReadFunction<any>;
    saveMergePreset?: FieldPolicy<any> | FieldReadFunction<any>;
    setCategoryMeta?: FieldPolicy<any> | FieldReadFunction<any>;
    setCategoryMetas?: FieldPolicy<any> | FieldReadFunction<any>;
    setChapterMeta?: FieldPolicy<any> | FieldReadFunction<any>;
    setChapterMetas?: FieldPolicy<any> | FieldReadFunction<any>;
    setGlobalMeta?: FieldPolicy<any> | FieldReadFunction<any>;
    setGlobalMetas?: FieldPolicy<any> | FieldReadFunction<any>;
    setMangaMeta?: FieldPolicy<any> | FieldReadFunction<any>;
    setMangaMetas?: FieldPolicy<any> | FieldReadFunction<any>;
    setMergeCover?: FieldPolicy<any> | FieldReadFunction<any>;
    setMergeEntry?: FieldPolicy<any> | FieldReadFunction<any>;
    setMergeOffsets?: FieldPolicy<any> | FieldReadFunction<any>;
    setMergeOptions?: FieldPolicy<any> | FieldReadFunction<any>;
    setSettings?: FieldPolicy<any> | FieldReadFunction<any>;
    setSourceMeta?: FieldPolicy<any> | FieldReadFunction<any>;
    setSourceMetas?: FieldPolicy<any> | FieldReadFunction<any>;
    splitMergedChapter?: FieldPolicy<any> | FieldReadFunction<any>;
    splitSeries?: FieldPolicy<any> | FieldReadFunction<any>;
    startDownloader?: FieldPolicy<any> | FieldReadFunction<any>;
    startSync?: FieldPolicy<any> | FieldReadFunction<any>;
    stopDownloader?: FieldPolicy<any> | FieldReadFunction<any>;
    trackProgress?: FieldPolicy<any> | FieldReadFunction<any>;
    unbindTrack?: FieldPolicy<any> | FieldReadFunction<any>;
    undoForkOperation?: FieldPolicy<any> | FieldReadFunction<any>;
    undoMergeChange?: FieldPolicy<any> | FieldReadFunction<any>;
    undoReindexAdopt?: FieldPolicy<any> | FieldReadFunction<any>;
    updateCategories?: FieldPolicy<any> | FieldReadFunction<any>;
    updateCategory?: FieldPolicy<any> | FieldReadFunction<any>;
    updateCategoryManga?: FieldPolicy<any> | FieldReadFunction<any>;
    updateCategoryOrder?: FieldPolicy<any> | FieldReadFunction<any>;
    updateChapter?: FieldPolicy<any> | FieldReadFunction<any>;
    updateChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    updateExtension?: FieldPolicy<any> | FieldReadFunction<any>;
    updateExtensions?: FieldPolicy<any> | FieldReadFunction<any>;
    updateLibrary?: FieldPolicy<any> | FieldReadFunction<any>;
    updateLibraryManga?: FieldPolicy<any> | FieldReadFunction<any>;
    updateManga?: FieldPolicy<any> | FieldReadFunction<any>;
    updateMangaCategories?: FieldPolicy<any> | FieldReadFunction<any>;
    updateMangas?: FieldPolicy<any> | FieldReadFunction<any>;
    updateMangasCategories?: FieldPolicy<any> | FieldReadFunction<any>;
    updateSourcePreference?: FieldPolicy<any> | FieldReadFunction<any>;
    updateStop?: FieldPolicy<any> | FieldReadFunction<any>;
    updateTrack?: FieldPolicy<any> | FieldReadFunction<any>;
    updateWebUI?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NodeListKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | 'totalCount' | NodeListKeySpecifier)[];
export type NodeListFieldPolicy = {
    edges?: FieldPolicy<any> | FieldReadFunction<any>;
    nodes?: FieldPolicy<any> | FieldReadFunction<any>;
    pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OSInfoKeySpecifier = ('build' | 'name' | 'version' | OSInfoKeySpecifier)[];
export type OSInfoFieldPolicy = {
    build?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    version?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PageInfoKeySpecifier = (
    | 'endCursor'
    | 'hasNextPage'
    | 'hasPreviousPage'
    | 'startCursor'
    | PageInfoKeySpecifier
)[];
export type PageInfoFieldPolicy = {
    endCursor?: FieldPolicy<any> | FieldReadFunction<any>;
    hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>;
    hasPreviousPage?: FieldPolicy<any> | FieldReadFunction<any>;
    startCursor?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PartialSettingsTypeKeySpecifier = (
    | 'authMode'
    | 'authPassword'
    | 'authUsername'
    | 'autoBackupIncludeCategories'
    | 'autoBackupIncludeChapters'
    | 'autoBackupIncludeClientData'
    | 'autoBackupIncludeHistory'
    | 'autoBackupIncludeManga'
    | 'autoBackupIncludeServerSettings'
    | 'autoBackupIncludeTracking'
    | 'autoDownloadAheadLimit'
    | 'autoDownloadIgnoreReUploads'
    | 'autoDownloadNewChapters'
    | 'autoDownloadNewChaptersLimit'
    | 'backupInterval'
    | 'backupPath'
    | 'backupTTL'
    | 'backupTime'
    | 'basicAuthEnabled'
    | 'basicAuthPassword'
    | 'basicAuthUsername'
    | 'databasePassword'
    | 'databaseType'
    | 'databaseUrl'
    | 'databaseUsername'
    | 'debugLogsEnabled'
    | 'doctorEnabled'
    | 'doctorSchedule'
    | 'downloadAsCbz'
    | 'downloadConversions'
    | 'downloadsPath'
    | 'duplicatesAutoSuggestMerges'
    | 'duplicatesBackgroundRefresh'
    | 'duplicatesBlockSequels'
    | 'duplicatesEnabled'
    | 'duplicatesMergeSameSourceParts'
    | 'duplicatesMinThreshold'
    | 'duplicatesSensitivityPreset'
    | 'duplicatesStrongThreshold'
    | 'duplicatesUseThumbnailHash'
    | 'duplicatesUseTrackerMatching'
    | 'duplicatesWeightAlias'
    | 'duplicatesWeightChapter'
    | 'duplicatesWeightCoreTitle'
    | 'duplicatesWeightThumbnail'
    | 'duplicatesWeightTitle'
    | 'duplicatesWeightToken'
    | 'duplicatesWeightTracker'
    | 'duplicatesWeightUrl'
    | 'electronPath'
    | 'excludeCompleted'
    | 'excludeEntryWithUnreadChapters'
    | 'excludeNotStarted'
    | 'excludeUnreadChapters'
    | 'extensionRepos'
    | 'flareSolverrAsResponseFallback'
    | 'flareSolverrEnabled'
    | 'flareSolverrSessionName'
    | 'flareSolverrSessionTtl'
    | 'flareSolverrTimeout'
    | 'flareSolverrUrl'
    | 'forkStockMode'
    | 'globalUpdateInterval'
    | 'gqlDebugLogsEnabled'
    | 'initialOpenInBrowserEnabled'
    | 'ip'
    | 'jwtAudience'
    | 'jwtRefreshExpiry'
    | 'jwtTokenExpiry'
    | 'kcefEnabled'
    | 'koreaderSyncChecksumMethod'
    | 'koreaderSyncDeviceId'
    | 'koreaderSyncPercentageTolerance'
    | 'koreaderSyncServerUrl'
    | 'koreaderSyncStrategy'
    | 'koreaderSyncStrategyBackward'
    | 'koreaderSyncStrategyForward'
    | 'koreaderSyncUserkey'
    | 'koreaderSyncUsername'
    | 'lifecycleConfirmPurgeText'
    | 'lifecycleRestoreSourcesOnRemoveMerged'
    | 'lifecycleTrashEnabled'
    | 'lifecycleTrashRetentionDays'
    | 'localSourcePath'
    | 'maxLogFileSize'
    | 'maxLogFiles'
    | 'maxLogFolderSize'
    | 'maxSourcesInParallel'
    | 'mergeBackupEnabled'
    | 'mergeBackupFlattenExport'
    | 'mergeChapterDisplay'
    | 'mergeChapterLevelEnabled'
    | 'mergeDedupeStrategy'
    | 'mergeDefaultMode'
    | 'mergeDetectRemovedChapters'
    | 'mergeDownloadOnceForMirrors'
    | 'mergeEnabled'
    | 'mergeExcludeFromSync'
    | 'mergeFallbackSourcesEnabled'
    | 'mergeMinimumSources'
    | 'mergeOfflineMode'
    | 'mergeOpdsVisibility'
    | 'mergeSplitRevalidateOnUpdate'
    | 'mergeTrackerPolicy'
    | 'mergeUnnumberedChapterMatching'
    | 'mergeUpdateIsolateSourceFailures'
    | 'mergeUpdateReapplyPlan'
    | 'migrationBlockMergedSources'
    | 'opdsCbzMimetype'
    | 'opdsChapterSortOrder'
    | 'opdsEnablePageReadProgress'
    | 'opdsItemsPerPage'
    | 'opdsMarkAsReadOnDownload'
    | 'opdsShowOnlyDownloadedChapters'
    | 'opdsShowOnlyUnreadChapters'
    | 'opdsSkipChapterMetadataFeed'
    | 'opdsUseBinaryFileSizes'
    | 'port'
    | 'progressBookmarkPolicy'
    | 'progressConflictPolicy'
    | 'progressDirection'
    | 'progressReadIsMonotonic'
    | 'progressSyncEnabled'
    | 'reindexAdoptMode'
    | 'reindexAllowFuzzy'
    | 'reindexDefaultDryRun'
    | 'reindexEnabled'
    | 'serveConversions'
    | 'socksProxyEnabled'
    | 'socksProxyHost'
    | 'socksProxyPassword'
    | 'socksProxyPort'
    | 'socksProxyUsername'
    | 'socksProxyVersion'
    | 'sourcePinEnabled'
    | 'syncDataCategories'
    | 'syncDataChapters'
    | 'syncDataHistory'
    | 'syncDataManga'
    | 'syncDataTracking'
    | 'syncInterval'
    | 'syncYomiApiKey'
    | 'syncYomiEnabled'
    | 'syncYomiHost'
    | 'systemTrayEnabled'
    | 'timeClearEnabled'
    | 'updateMangas'
    | 'useHikariConnectionPool'
    | 'webUIChannel'
    | 'webUIFlavor'
    | 'webUIInterface'
    | 'webUIUpdateCheckInterval'
    | PartialSettingsTypeKeySpecifier
)[];
export type PartialSettingsTypeFieldPolicy = {
    authMode?: FieldPolicy<any> | FieldReadFunction<any>;
    authPassword?: FieldPolicy<any> | FieldReadFunction<any>;
    authUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeCategories?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeClientData?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeHistory?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeManga?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeServerSettings?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeTracking?: FieldPolicy<any> | FieldReadFunction<any>;
    autoDownloadAheadLimit?: FieldPolicy<any> | FieldReadFunction<any>;
    autoDownloadIgnoreReUploads?: FieldPolicy<any> | FieldReadFunction<any>;
    autoDownloadNewChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    autoDownloadNewChaptersLimit?: FieldPolicy<any> | FieldReadFunction<any>;
    backupInterval?: FieldPolicy<any> | FieldReadFunction<any>;
    backupPath?: FieldPolicy<any> | FieldReadFunction<any>;
    backupTTL?: FieldPolicy<any> | FieldReadFunction<any>;
    backupTime?: FieldPolicy<any> | FieldReadFunction<any>;
    basicAuthEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    basicAuthPassword?: FieldPolicy<any> | FieldReadFunction<any>;
    basicAuthUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    databasePassword?: FieldPolicy<any> | FieldReadFunction<any>;
    databaseType?: FieldPolicy<any> | FieldReadFunction<any>;
    databaseUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    databaseUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    debugLogsEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    doctorEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    doctorSchedule?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadAsCbz?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadConversions?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadsPath?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesAutoSuggestMerges?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesBackgroundRefresh?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesBlockSequels?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesMergeSameSourceParts?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesMinThreshold?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesSensitivityPreset?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesStrongThreshold?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesUseThumbnailHash?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesUseTrackerMatching?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightAlias?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightChapter?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightCoreTitle?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightThumbnail?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightTitle?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightToken?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightTracker?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    electronPath?: FieldPolicy<any> | FieldReadFunction<any>;
    excludeCompleted?: FieldPolicy<any> | FieldReadFunction<any>;
    excludeEntryWithUnreadChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    excludeNotStarted?: FieldPolicy<any> | FieldReadFunction<any>;
    excludeUnreadChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    extensionRepos?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrAsResponseFallback?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrSessionName?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrSessionTtl?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrTimeout?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    forkStockMode?: FieldPolicy<any> | FieldReadFunction<any>;
    globalUpdateInterval?: FieldPolicy<any> | FieldReadFunction<any>;
    gqlDebugLogsEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    initialOpenInBrowserEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    ip?: FieldPolicy<any> | FieldReadFunction<any>;
    jwtAudience?: FieldPolicy<any> | FieldReadFunction<any>;
    jwtRefreshExpiry?: FieldPolicy<any> | FieldReadFunction<any>;
    jwtTokenExpiry?: FieldPolicy<any> | FieldReadFunction<any>;
    kcefEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncChecksumMethod?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncDeviceId?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncPercentageTolerance?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncServerUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncStrategy?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncStrategyBackward?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncStrategyForward?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncUserkey?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    lifecycleConfirmPurgeText?: FieldPolicy<any> | FieldReadFunction<any>;
    lifecycleRestoreSourcesOnRemoveMerged?: FieldPolicy<any> | FieldReadFunction<any>;
    lifecycleTrashEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    lifecycleTrashRetentionDays?: FieldPolicy<any> | FieldReadFunction<any>;
    localSourcePath?: FieldPolicy<any> | FieldReadFunction<any>;
    maxLogFileSize?: FieldPolicy<any> | FieldReadFunction<any>;
    maxLogFiles?: FieldPolicy<any> | FieldReadFunction<any>;
    maxLogFolderSize?: FieldPolicy<any> | FieldReadFunction<any>;
    maxSourcesInParallel?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeBackupEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeBackupFlattenExport?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeChapterDisplay?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeChapterLevelEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeDedupeStrategy?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeDefaultMode?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeDetectRemovedChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeDownloadOnceForMirrors?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeExcludeFromSync?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeFallbackSourcesEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeMinimumSources?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeOfflineMode?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeOpdsVisibility?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeSplitRevalidateOnUpdate?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeTrackerPolicy?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeUnnumberedChapterMatching?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeUpdateIsolateSourceFailures?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeUpdateReapplyPlan?: FieldPolicy<any> | FieldReadFunction<any>;
    migrationBlockMergedSources?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsCbzMimetype?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsChapterSortOrder?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsEnablePageReadProgress?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsItemsPerPage?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsMarkAsReadOnDownload?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsShowOnlyDownloadedChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsShowOnlyUnreadChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsSkipChapterMetadataFeed?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsUseBinaryFileSizes?: FieldPolicy<any> | FieldReadFunction<any>;
    port?: FieldPolicy<any> | FieldReadFunction<any>;
    progressBookmarkPolicy?: FieldPolicy<any> | FieldReadFunction<any>;
    progressConflictPolicy?: FieldPolicy<any> | FieldReadFunction<any>;
    progressDirection?: FieldPolicy<any> | FieldReadFunction<any>;
    progressReadIsMonotonic?: FieldPolicy<any> | FieldReadFunction<any>;
    progressSyncEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexAdoptMode?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexAllowFuzzy?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexDefaultDryRun?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    serveConversions?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyHost?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyPassword?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyPort?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyVersion?: FieldPolicy<any> | FieldReadFunction<any>;
    sourcePinEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataCategories?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataHistory?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataManga?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataTracking?: FieldPolicy<any> | FieldReadFunction<any>;
    syncInterval?: FieldPolicy<any> | FieldReadFunction<any>;
    syncYomiApiKey?: FieldPolicy<any> | FieldReadFunction<any>;
    syncYomiEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    syncYomiHost?: FieldPolicy<any> | FieldReadFunction<any>;
    systemTrayEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    timeClearEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    updateMangas?: FieldPolicy<any> | FieldReadFunction<any>;
    useHikariConnectionPool?: FieldPolicy<any> | FieldReadFunction<any>;
    webUIChannel?: FieldPolicy<any> | FieldReadFunction<any>;
    webUIFlavor?: FieldPolicy<any> | FieldReadFunction<any>;
    webUIInterface?: FieldPolicy<any> | FieldReadFunction<any>;
    webUIUpdateCheckInterval?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PauseTimeClearPayloadKeySpecifier = ('clientMutationId' | 'status' | PauseTimeClearPayloadKeySpecifier)[];
export type PauseTimeClearPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PlatformInfoKeySpecifier = ('arch' | 'headless' | 'jvm' | 'os' | PlatformInfoKeySpecifier)[];
export type PlatformInfoFieldPolicy = {
    arch?: FieldPolicy<any> | FieldReadFunction<any>;
    headless?: FieldPolicy<any> | FieldReadFunction<any>;
    jvm?: FieldPolicy<any> | FieldReadFunction<any>;
    os?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PreviewPurgePayloadKeySpecifier = ('clientMutationId' | 'preview' | PreviewPurgePayloadKeySpecifier)[];
export type PreviewPurgePayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    preview?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PullKoSyncProgressPayloadKeySpecifier = (
    | 'chapter'
    | 'clientMutationId'
    | 'syncConflict'
    | PullKoSyncProgressPayloadKeySpecifier
)[];
export type PullKoSyncProgressPayloadFieldPolicy = {
    chapter?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    syncConflict?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PushKoSyncProgressPayloadKeySpecifier = (
    | 'chapter'
    | 'clientMutationId'
    | 'success'
    | PushKoSyncProgressPayloadKeySpecifier
)[];
export type PushKoSyncProgressPayloadFieldPolicy = {
    chapter?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    success?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type QueryKeySpecifier = (
    | 'aboutServer'
    | 'aboutWebUI'
    | 'autoMergePlan'
    | 'categories'
    | 'category'
    | 'chapter'
    | 'chapters'
    | 'checkForServerUpdates'
    | 'checkForWebUIUpdate'
    | 'doctorLastReport'
    | 'downloadStatus'
    | 'duplicateCandidates'
    | 'extension'
    | 'extensionStore'
    | 'extensionStores'
    | 'extensions'
    | 'forkFeaturesAvailable'
    | 'forkJournal'
    | 'forkMangaStates'
    | 'forkMigrationCheck'
    | 'getWebUIUpdateStatus'
    | 'koSyncStatus'
    | 'lastSyncStatus'
    | 'lastUpdateTimestamp'
    | 'libraryUpdateStatus'
    | 'manga'
    | 'mangas'
    | 'mergeInfo'
    | 'mergePresets'
    | 'mergePreview'
    | 'mergeSuggestions'
    | 'meta'
    | 'metas'
    | 'reindexLastReport'
    | 'restoreStatus'
    | 'searchTracker'
    | 'settings'
    | 'source'
    | 'sources'
    | 'timeClearStatus'
    | 'trackRecord'
    | 'trackRecords'
    | 'tracker'
    | 'trackers'
    | 'trashMangas'
    | 'updateStatus'
    | 'validateBackup'
    | QueryKeySpecifier
)[];
export type QueryFieldPolicy = {
    aboutServer?: FieldPolicy<any> | FieldReadFunction<any>;
    aboutWebUI?: FieldPolicy<any> | FieldReadFunction<any>;
    autoMergePlan?: FieldPolicy<any> | FieldReadFunction<any>;
    categories?: FieldPolicy<any> | FieldReadFunction<any>;
    category?: FieldPolicy<any> | FieldReadFunction<any>;
    chapter?: FieldPolicy<any> | FieldReadFunction<any>;
    chapters?: FieldPolicy<any> | FieldReadFunction<any>;
    checkForServerUpdates?: FieldPolicy<any> | FieldReadFunction<any>;
    checkForWebUIUpdate?: FieldPolicy<any> | FieldReadFunction<any>;
    doctorLastReport?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadStatus?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicateCandidates?: FieldPolicy<any> | FieldReadFunction<any>;
    extension?: FieldPolicy<any> | FieldReadFunction<any>;
    extensionStore?: FieldPolicy<any> | FieldReadFunction<any>;
    extensionStores?: FieldPolicy<any> | FieldReadFunction<any>;
    extensions?: FieldPolicy<any> | FieldReadFunction<any>;
    forkFeaturesAvailable?: FieldPolicy<any> | FieldReadFunction<any>;
    forkJournal?: FieldPolicy<any> | FieldReadFunction<any>;
    forkMangaStates?: FieldPolicy<any> | FieldReadFunction<any>;
    forkMigrationCheck?: FieldPolicy<any> | FieldReadFunction<any>;
    getWebUIUpdateStatus?: FieldPolicy<any> | FieldReadFunction<any>;
    koSyncStatus?: FieldPolicy<any> | FieldReadFunction<any>;
    lastSyncStatus?: FieldPolicy<any> | FieldReadFunction<any>;
    lastUpdateTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
    libraryUpdateStatus?: FieldPolicy<any> | FieldReadFunction<any>;
    manga?: FieldPolicy<any> | FieldReadFunction<any>;
    mangas?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    mergePresets?: FieldPolicy<any> | FieldReadFunction<any>;
    mergePreview?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeSuggestions?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
    metas?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexLastReport?: FieldPolicy<any> | FieldReadFunction<any>;
    restoreStatus?: FieldPolicy<any> | FieldReadFunction<any>;
    searchTracker?: FieldPolicy<any> | FieldReadFunction<any>;
    settings?: FieldPolicy<any> | FieldReadFunction<any>;
    source?: FieldPolicy<any> | FieldReadFunction<any>;
    sources?: FieldPolicy<any> | FieldReadFunction<any>;
    timeClearStatus?: FieldPolicy<any> | FieldReadFunction<any>;
    trackRecord?: FieldPolicy<any> | FieldReadFunction<any>;
    trackRecords?: FieldPolicy<any> | FieldReadFunction<any>;
    tracker?: FieldPolicy<any> | FieldReadFunction<any>;
    trackers?: FieldPolicy<any> | FieldReadFunction<any>;
    trashMangas?: FieldPolicy<any> | FieldReadFunction<any>;
    updateStatus?: FieldPolicy<any> | FieldReadFunction<any>;
    validateBackup?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RefreshLocalLibraryPayloadKeySpecifier = (
    | 'chaptersUpdated'
    | 'clientMutationId'
    | 'comicInfoKept'
    | 'comicInfoRebuilt'
    | 'failed'
    | 'failureSamples'
    | 'foldersConverted'
    | 'foldersScanned'
    | 'mangaUpdated'
    | RefreshLocalLibraryPayloadKeySpecifier
)[];
export type RefreshLocalLibraryPayloadFieldPolicy = {
    chaptersUpdated?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    comicInfoKept?: FieldPolicy<any> | FieldReadFunction<any>;
    comicInfoRebuilt?: FieldPolicy<any> | FieldReadFunction<any>;
    failed?: FieldPolicy<any> | FieldReadFunction<any>;
    failureSamples?: FieldPolicy<any> | FieldReadFunction<any>;
    foldersConverted?: FieldPolicy<any> | FieldReadFunction<any>;
    foldersScanned?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaUpdated?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RefreshMergedMangaPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'result'
    | RefreshMergedMangaPayloadKeySpecifier
)[];
export type RefreshMergedMangaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    result?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RefreshTokenPayloadKeySpecifier = ('accessToken' | 'clientMutationId' | RefreshTokenPayloadKeySpecifier)[];
export type RefreshTokenPayloadFieldPolicy = {
    accessToken?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReindexAdoptPayloadKeySpecifier = ('clientMutationId' | 'journalIds' | ReindexAdoptPayloadKeySpecifier)[];
export type ReindexAdoptPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    journalIds?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReindexScanPayloadKeySpecifier = ('clientMutationId' | 'report' | ReindexScanPayloadKeySpecifier)[];
export type ReindexScanPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    report?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RemoveExtensionStorePayloadKeySpecifier = (
    | 'clientMutationId'
    | 'extensionStore'
    | RemoveExtensionStorePayloadKeySpecifier
)[];
export type RemoveExtensionStorePayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    extensionStore?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReorderChapterDownloadPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'downloadStatus'
    | ReorderChapterDownloadPayloadKeySpecifier
)[];
export type ReorderChapterDownloadPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadStatus?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ResetSettingsPayloadKeySpecifier = ('clientMutationId' | 'settings' | ResetSettingsPayloadKeySpecifier)[];
export type ResetSettingsPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    settings?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RestoreBackupPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'id'
    | 'status'
    | RestoreBackupPayloadKeySpecifier
)[];
export type RestoreBackupPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    id?: FieldPolicy<any> | FieldReadFunction<any>;
    status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ResumeTimeClearPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'result'
    | 'status'
    | ResumeTimeClearPayloadKeySpecifier
)[];
export type ResumeTimeClearPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    result?: FieldPolicy<any> | FieldReadFunction<any>;
    status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SaveMergePresetPayloadKeySpecifier = ('clientMutationId' | 'preset' | SaveMergePresetPayloadKeySpecifier)[];
export type SaveMergePresetPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    preset?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchTrackerPayloadKeySpecifier = ('trackSearches' | SearchTrackerPayloadKeySpecifier)[];
export type SearchTrackerPayloadFieldPolicy = {
    trackSearches?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SelectFilterKeySpecifier = ('default' | 'name' | 'values' | SelectFilterKeySpecifier)[];
export type SelectFilterFieldPolicy = {
    default?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    values?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SeparatorFilterKeySpecifier = ('name' | SeparatorFilterKeySpecifier)[];
export type SeparatorFilterFieldPolicy = {
    name?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetCategoryMetaPayloadKeySpecifier = ('clientMutationId' | 'meta' | SetCategoryMetaPayloadKeySpecifier)[];
export type SetCategoryMetaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetCategoryMetasPayloadKeySpecifier = (
    | 'categories'
    | 'clientMutationId'
    | 'metas'
    | SetCategoryMetasPayloadKeySpecifier
)[];
export type SetCategoryMetasPayloadFieldPolicy = {
    categories?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    metas?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetChapterMetaPayloadKeySpecifier = ('clientMutationId' | 'meta' | SetChapterMetaPayloadKeySpecifier)[];
export type SetChapterMetaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetChapterMetasPayloadKeySpecifier = (
    | 'chapters'
    | 'clientMutationId'
    | 'metas'
    | SetChapterMetasPayloadKeySpecifier
)[];
export type SetChapterMetasPayloadFieldPolicy = {
    chapters?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    metas?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetGlobalMetaPayloadKeySpecifier = ('clientMutationId' | 'meta' | SetGlobalMetaPayloadKeySpecifier)[];
export type SetGlobalMetaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetGlobalMetasPayloadKeySpecifier = ('clientMutationId' | 'metas' | SetGlobalMetasPayloadKeySpecifier)[];
export type SetGlobalMetasPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    metas?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetMangaMetaPayloadKeySpecifier = ('clientMutationId' | 'meta' | SetMangaMetaPayloadKeySpecifier)[];
export type SetMangaMetaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetMangaMetasPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'mangas'
    | 'metas'
    | SetMangaMetasPayloadKeySpecifier
)[];
export type SetMangaMetasPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    mangas?: FieldPolicy<any> | FieldReadFunction<any>;
    metas?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetMergeCoverPayloadKeySpecifier = ('clientMutationId' | 'groupId' | SetMergeCoverPayloadKeySpecifier)[];
export type SetMergeCoverPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    groupId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetSettingsPayloadKeySpecifier = ('clientMutationId' | 'settings' | SetSettingsPayloadKeySpecifier)[];
export type SetSettingsPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    settings?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetSourceMetaPayloadKeySpecifier = ('clientMutationId' | 'meta' | SetSourceMetaPayloadKeySpecifier)[];
export type SetSourceMetaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetSourceMetasPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'metas'
    | 'sources'
    | SetSourceMetasPayloadKeySpecifier
)[];
export type SetSourceMetasPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    metas?: FieldPolicy<any> | FieldReadFunction<any>;
    sources?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SettingsKeySpecifier = (
    | 'authMode'
    | 'authPassword'
    | 'authUsername'
    | 'autoBackupIncludeCategories'
    | 'autoBackupIncludeChapters'
    | 'autoBackupIncludeClientData'
    | 'autoBackupIncludeHistory'
    | 'autoBackupIncludeManga'
    | 'autoBackupIncludeServerSettings'
    | 'autoBackupIncludeTracking'
    | 'autoDownloadAheadLimit'
    | 'autoDownloadIgnoreReUploads'
    | 'autoDownloadNewChapters'
    | 'autoDownloadNewChaptersLimit'
    | 'backupInterval'
    | 'backupPath'
    | 'backupTTL'
    | 'backupTime'
    | 'basicAuthEnabled'
    | 'basicAuthPassword'
    | 'basicAuthUsername'
    | 'databasePassword'
    | 'databaseType'
    | 'databaseUrl'
    | 'databaseUsername'
    | 'debugLogsEnabled'
    | 'doctorEnabled'
    | 'doctorSchedule'
    | 'downloadAsCbz'
    | 'downloadConversions'
    | 'downloadsPath'
    | 'duplicatesAutoSuggestMerges'
    | 'duplicatesBackgroundRefresh'
    | 'duplicatesBlockSequels'
    | 'duplicatesEnabled'
    | 'duplicatesMergeSameSourceParts'
    | 'duplicatesMinThreshold'
    | 'duplicatesSensitivityPreset'
    | 'duplicatesStrongThreshold'
    | 'duplicatesUseThumbnailHash'
    | 'duplicatesUseTrackerMatching'
    | 'duplicatesWeightAlias'
    | 'duplicatesWeightChapter'
    | 'duplicatesWeightCoreTitle'
    | 'duplicatesWeightThumbnail'
    | 'duplicatesWeightTitle'
    | 'duplicatesWeightToken'
    | 'duplicatesWeightTracker'
    | 'duplicatesWeightUrl'
    | 'electronPath'
    | 'excludeCompleted'
    | 'excludeEntryWithUnreadChapters'
    | 'excludeNotStarted'
    | 'excludeUnreadChapters'
    | 'extensionRepos'
    | 'flareSolverrAsResponseFallback'
    | 'flareSolverrEnabled'
    | 'flareSolverrSessionName'
    | 'flareSolverrSessionTtl'
    | 'flareSolverrTimeout'
    | 'flareSolverrUrl'
    | 'forkStockMode'
    | 'globalUpdateInterval'
    | 'gqlDebugLogsEnabled'
    | 'initialOpenInBrowserEnabled'
    | 'ip'
    | 'jwtAudience'
    | 'jwtRefreshExpiry'
    | 'jwtTokenExpiry'
    | 'kcefEnabled'
    | 'koreaderSyncChecksumMethod'
    | 'koreaderSyncDeviceId'
    | 'koreaderSyncPercentageTolerance'
    | 'koreaderSyncServerUrl'
    | 'koreaderSyncStrategy'
    | 'koreaderSyncStrategyBackward'
    | 'koreaderSyncStrategyForward'
    | 'koreaderSyncUserkey'
    | 'koreaderSyncUsername'
    | 'lifecycleConfirmPurgeText'
    | 'lifecycleRestoreSourcesOnRemoveMerged'
    | 'lifecycleTrashEnabled'
    | 'lifecycleTrashRetentionDays'
    | 'localSourcePath'
    | 'maxLogFileSize'
    | 'maxLogFiles'
    | 'maxLogFolderSize'
    | 'maxSourcesInParallel'
    | 'mergeBackupEnabled'
    | 'mergeBackupFlattenExport'
    | 'mergeChapterDisplay'
    | 'mergeChapterLevelEnabled'
    | 'mergeDedupeStrategy'
    | 'mergeDefaultMode'
    | 'mergeDetectRemovedChapters'
    | 'mergeDownloadOnceForMirrors'
    | 'mergeEnabled'
    | 'mergeExcludeFromSync'
    | 'mergeFallbackSourcesEnabled'
    | 'mergeMinimumSources'
    | 'mergeOfflineMode'
    | 'mergeOpdsVisibility'
    | 'mergeSplitRevalidateOnUpdate'
    | 'mergeTrackerPolicy'
    | 'mergeUnnumberedChapterMatching'
    | 'mergeUpdateIsolateSourceFailures'
    | 'mergeUpdateReapplyPlan'
    | 'migrationBlockMergedSources'
    | 'opdsCbzMimetype'
    | 'opdsChapterSortOrder'
    | 'opdsEnablePageReadProgress'
    | 'opdsItemsPerPage'
    | 'opdsMarkAsReadOnDownload'
    | 'opdsShowOnlyDownloadedChapters'
    | 'opdsShowOnlyUnreadChapters'
    | 'opdsSkipChapterMetadataFeed'
    | 'opdsUseBinaryFileSizes'
    | 'port'
    | 'progressBookmarkPolicy'
    | 'progressConflictPolicy'
    | 'progressDirection'
    | 'progressReadIsMonotonic'
    | 'progressSyncEnabled'
    | 'reindexAdoptMode'
    | 'reindexAllowFuzzy'
    | 'reindexDefaultDryRun'
    | 'reindexEnabled'
    | 'serveConversions'
    | 'socksProxyEnabled'
    | 'socksProxyHost'
    | 'socksProxyPassword'
    | 'socksProxyPort'
    | 'socksProxyUsername'
    | 'socksProxyVersion'
    | 'sourcePinEnabled'
    | 'syncDataCategories'
    | 'syncDataChapters'
    | 'syncDataHistory'
    | 'syncDataManga'
    | 'syncDataTracking'
    | 'syncInterval'
    | 'syncYomiApiKey'
    | 'syncYomiEnabled'
    | 'syncYomiHost'
    | 'systemTrayEnabled'
    | 'timeClearEnabled'
    | 'updateMangas'
    | 'useHikariConnectionPool'
    | 'webUIChannel'
    | 'webUIFlavor'
    | 'webUIInterface'
    | 'webUIUpdateCheckInterval'
    | SettingsKeySpecifier
)[];
export type SettingsFieldPolicy = {
    authMode?: FieldPolicy<any> | FieldReadFunction<any>;
    authPassword?: FieldPolicy<any> | FieldReadFunction<any>;
    authUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeCategories?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeClientData?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeHistory?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeManga?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeServerSettings?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeTracking?: FieldPolicy<any> | FieldReadFunction<any>;
    autoDownloadAheadLimit?: FieldPolicy<any> | FieldReadFunction<any>;
    autoDownloadIgnoreReUploads?: FieldPolicy<any> | FieldReadFunction<any>;
    autoDownloadNewChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    autoDownloadNewChaptersLimit?: FieldPolicy<any> | FieldReadFunction<any>;
    backupInterval?: FieldPolicy<any> | FieldReadFunction<any>;
    backupPath?: FieldPolicy<any> | FieldReadFunction<any>;
    backupTTL?: FieldPolicy<any> | FieldReadFunction<any>;
    backupTime?: FieldPolicy<any> | FieldReadFunction<any>;
    basicAuthEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    basicAuthPassword?: FieldPolicy<any> | FieldReadFunction<any>;
    basicAuthUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    databasePassword?: FieldPolicy<any> | FieldReadFunction<any>;
    databaseType?: FieldPolicy<any> | FieldReadFunction<any>;
    databaseUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    databaseUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    debugLogsEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    doctorEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    doctorSchedule?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadAsCbz?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadConversions?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadsPath?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesAutoSuggestMerges?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesBackgroundRefresh?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesBlockSequels?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesMergeSameSourceParts?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesMinThreshold?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesSensitivityPreset?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesStrongThreshold?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesUseThumbnailHash?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesUseTrackerMatching?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightAlias?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightChapter?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightCoreTitle?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightThumbnail?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightTitle?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightToken?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightTracker?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    electronPath?: FieldPolicy<any> | FieldReadFunction<any>;
    excludeCompleted?: FieldPolicy<any> | FieldReadFunction<any>;
    excludeEntryWithUnreadChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    excludeNotStarted?: FieldPolicy<any> | FieldReadFunction<any>;
    excludeUnreadChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    extensionRepos?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrAsResponseFallback?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrSessionName?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrSessionTtl?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrTimeout?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    forkStockMode?: FieldPolicy<any> | FieldReadFunction<any>;
    globalUpdateInterval?: FieldPolicy<any> | FieldReadFunction<any>;
    gqlDebugLogsEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    initialOpenInBrowserEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    ip?: FieldPolicy<any> | FieldReadFunction<any>;
    jwtAudience?: FieldPolicy<any> | FieldReadFunction<any>;
    jwtRefreshExpiry?: FieldPolicy<any> | FieldReadFunction<any>;
    jwtTokenExpiry?: FieldPolicy<any> | FieldReadFunction<any>;
    kcefEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncChecksumMethod?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncDeviceId?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncPercentageTolerance?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncServerUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncStrategy?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncStrategyBackward?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncStrategyForward?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncUserkey?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    lifecycleConfirmPurgeText?: FieldPolicy<any> | FieldReadFunction<any>;
    lifecycleRestoreSourcesOnRemoveMerged?: FieldPolicy<any> | FieldReadFunction<any>;
    lifecycleTrashEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    lifecycleTrashRetentionDays?: FieldPolicy<any> | FieldReadFunction<any>;
    localSourcePath?: FieldPolicy<any> | FieldReadFunction<any>;
    maxLogFileSize?: FieldPolicy<any> | FieldReadFunction<any>;
    maxLogFiles?: FieldPolicy<any> | FieldReadFunction<any>;
    maxLogFolderSize?: FieldPolicy<any> | FieldReadFunction<any>;
    maxSourcesInParallel?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeBackupEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeBackupFlattenExport?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeChapterDisplay?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeChapterLevelEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeDedupeStrategy?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeDefaultMode?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeDetectRemovedChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeDownloadOnceForMirrors?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeExcludeFromSync?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeFallbackSourcesEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeMinimumSources?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeOfflineMode?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeOpdsVisibility?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeSplitRevalidateOnUpdate?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeTrackerPolicy?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeUnnumberedChapterMatching?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeUpdateIsolateSourceFailures?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeUpdateReapplyPlan?: FieldPolicy<any> | FieldReadFunction<any>;
    migrationBlockMergedSources?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsCbzMimetype?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsChapterSortOrder?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsEnablePageReadProgress?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsItemsPerPage?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsMarkAsReadOnDownload?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsShowOnlyDownloadedChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsShowOnlyUnreadChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsSkipChapterMetadataFeed?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsUseBinaryFileSizes?: FieldPolicy<any> | FieldReadFunction<any>;
    port?: FieldPolicy<any> | FieldReadFunction<any>;
    progressBookmarkPolicy?: FieldPolicy<any> | FieldReadFunction<any>;
    progressConflictPolicy?: FieldPolicy<any> | FieldReadFunction<any>;
    progressDirection?: FieldPolicy<any> | FieldReadFunction<any>;
    progressReadIsMonotonic?: FieldPolicy<any> | FieldReadFunction<any>;
    progressSyncEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexAdoptMode?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexAllowFuzzy?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexDefaultDryRun?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    serveConversions?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyHost?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyPassword?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyPort?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyVersion?: FieldPolicy<any> | FieldReadFunction<any>;
    sourcePinEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataCategories?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataHistory?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataManga?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataTracking?: FieldPolicy<any> | FieldReadFunction<any>;
    syncInterval?: FieldPolicy<any> | FieldReadFunction<any>;
    syncYomiApiKey?: FieldPolicy<any> | FieldReadFunction<any>;
    syncYomiEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    syncYomiHost?: FieldPolicy<any> | FieldReadFunction<any>;
    systemTrayEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    timeClearEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    updateMangas?: FieldPolicy<any> | FieldReadFunction<any>;
    useHikariConnectionPool?: FieldPolicy<any> | FieldReadFunction<any>;
    webUIChannel?: FieldPolicy<any> | FieldReadFunction<any>;
    webUIFlavor?: FieldPolicy<any> | FieldReadFunction<any>;
    webUIInterface?: FieldPolicy<any> | FieldReadFunction<any>;
    webUIUpdateCheckInterval?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SettingsDownloadConversionKeySpecifier = (
    | 'callTimeout'
    | 'compressionLevel'
    | 'connectTimeout'
    | 'headers'
    | 'mimeType'
    | 'target'
    | SettingsDownloadConversionKeySpecifier
)[];
export type SettingsDownloadConversionFieldPolicy = {
    callTimeout?: FieldPolicy<any> | FieldReadFunction<any>;
    compressionLevel?: FieldPolicy<any> | FieldReadFunction<any>;
    connectTimeout?: FieldPolicy<any> | FieldReadFunction<any>;
    headers?: FieldPolicy<any> | FieldReadFunction<any>;
    mimeType?: FieldPolicy<any> | FieldReadFunction<any>;
    target?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SettingsDownloadConversionHeaderKeySpecifier = (
    | 'name'
    | 'value'
    | SettingsDownloadConversionHeaderKeySpecifier
)[];
export type SettingsDownloadConversionHeaderFieldPolicy = {
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SettingsDownloadConversionHeaderTypeKeySpecifier = (
    | 'name'
    | 'value'
    | SettingsDownloadConversionHeaderTypeKeySpecifier
)[];
export type SettingsDownloadConversionHeaderTypeFieldPolicy = {
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SettingsDownloadConversionTypeKeySpecifier = (
    | 'callTimeout'
    | 'compressionLevel'
    | 'connectTimeout'
    | 'headers'
    | 'mimeType'
    | 'target'
    | SettingsDownloadConversionTypeKeySpecifier
)[];
export type SettingsDownloadConversionTypeFieldPolicy = {
    callTimeout?: FieldPolicy<any> | FieldReadFunction<any>;
    compressionLevel?: FieldPolicy<any> | FieldReadFunction<any>;
    connectTimeout?: FieldPolicy<any> | FieldReadFunction<any>;
    headers?: FieldPolicy<any> | FieldReadFunction<any>;
    mimeType?: FieldPolicy<any> | FieldReadFunction<any>;
    target?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SettingsTypeKeySpecifier = (
    | 'authMode'
    | 'authPassword'
    | 'authUsername'
    | 'autoBackupIncludeCategories'
    | 'autoBackupIncludeChapters'
    | 'autoBackupIncludeClientData'
    | 'autoBackupIncludeHistory'
    | 'autoBackupIncludeManga'
    | 'autoBackupIncludeServerSettings'
    | 'autoBackupIncludeTracking'
    | 'autoDownloadAheadLimit'
    | 'autoDownloadIgnoreReUploads'
    | 'autoDownloadNewChapters'
    | 'autoDownloadNewChaptersLimit'
    | 'backupInterval'
    | 'backupPath'
    | 'backupTTL'
    | 'backupTime'
    | 'basicAuthEnabled'
    | 'basicAuthPassword'
    | 'basicAuthUsername'
    | 'databasePassword'
    | 'databaseType'
    | 'databaseUrl'
    | 'databaseUsername'
    | 'debugLogsEnabled'
    | 'doctorEnabled'
    | 'doctorSchedule'
    | 'downloadAsCbz'
    | 'downloadConversions'
    | 'downloadsPath'
    | 'duplicatesAutoSuggestMerges'
    | 'duplicatesBackgroundRefresh'
    | 'duplicatesBlockSequels'
    | 'duplicatesEnabled'
    | 'duplicatesMergeSameSourceParts'
    | 'duplicatesMinThreshold'
    | 'duplicatesSensitivityPreset'
    | 'duplicatesStrongThreshold'
    | 'duplicatesUseThumbnailHash'
    | 'duplicatesUseTrackerMatching'
    | 'duplicatesWeightAlias'
    | 'duplicatesWeightChapter'
    | 'duplicatesWeightCoreTitle'
    | 'duplicatesWeightThumbnail'
    | 'duplicatesWeightTitle'
    | 'duplicatesWeightToken'
    | 'duplicatesWeightTracker'
    | 'duplicatesWeightUrl'
    | 'electronPath'
    | 'excludeCompleted'
    | 'excludeEntryWithUnreadChapters'
    | 'excludeNotStarted'
    | 'excludeUnreadChapters'
    | 'extensionRepos'
    | 'flareSolverrAsResponseFallback'
    | 'flareSolverrEnabled'
    | 'flareSolverrSessionName'
    | 'flareSolverrSessionTtl'
    | 'flareSolverrTimeout'
    | 'flareSolverrUrl'
    | 'forkStockMode'
    | 'globalUpdateInterval'
    | 'gqlDebugLogsEnabled'
    | 'initialOpenInBrowserEnabled'
    | 'ip'
    | 'jwtAudience'
    | 'jwtRefreshExpiry'
    | 'jwtTokenExpiry'
    | 'kcefEnabled'
    | 'koreaderSyncChecksumMethod'
    | 'koreaderSyncDeviceId'
    | 'koreaderSyncPercentageTolerance'
    | 'koreaderSyncServerUrl'
    | 'koreaderSyncStrategy'
    | 'koreaderSyncStrategyBackward'
    | 'koreaderSyncStrategyForward'
    | 'koreaderSyncUserkey'
    | 'koreaderSyncUsername'
    | 'lifecycleConfirmPurgeText'
    | 'lifecycleRestoreSourcesOnRemoveMerged'
    | 'lifecycleTrashEnabled'
    | 'lifecycleTrashRetentionDays'
    | 'localSourcePath'
    | 'maxLogFileSize'
    | 'maxLogFiles'
    | 'maxLogFolderSize'
    | 'maxSourcesInParallel'
    | 'mergeBackupEnabled'
    | 'mergeBackupFlattenExport'
    | 'mergeChapterDisplay'
    | 'mergeChapterLevelEnabled'
    | 'mergeDedupeStrategy'
    | 'mergeDefaultMode'
    | 'mergeDetectRemovedChapters'
    | 'mergeDownloadOnceForMirrors'
    | 'mergeEnabled'
    | 'mergeExcludeFromSync'
    | 'mergeFallbackSourcesEnabled'
    | 'mergeMinimumSources'
    | 'mergeOfflineMode'
    | 'mergeOpdsVisibility'
    | 'mergeSplitRevalidateOnUpdate'
    | 'mergeTrackerPolicy'
    | 'mergeUnnumberedChapterMatching'
    | 'mergeUpdateIsolateSourceFailures'
    | 'mergeUpdateReapplyPlan'
    | 'migrationBlockMergedSources'
    | 'opdsCbzMimetype'
    | 'opdsChapterSortOrder'
    | 'opdsEnablePageReadProgress'
    | 'opdsItemsPerPage'
    | 'opdsMarkAsReadOnDownload'
    | 'opdsShowOnlyDownloadedChapters'
    | 'opdsShowOnlyUnreadChapters'
    | 'opdsSkipChapterMetadataFeed'
    | 'opdsUseBinaryFileSizes'
    | 'port'
    | 'progressBookmarkPolicy'
    | 'progressConflictPolicy'
    | 'progressDirection'
    | 'progressReadIsMonotonic'
    | 'progressSyncEnabled'
    | 'reindexAdoptMode'
    | 'reindexAllowFuzzy'
    | 'reindexDefaultDryRun'
    | 'reindexEnabled'
    | 'serveConversions'
    | 'socksProxyEnabled'
    | 'socksProxyHost'
    | 'socksProxyPassword'
    | 'socksProxyPort'
    | 'socksProxyUsername'
    | 'socksProxyVersion'
    | 'sourcePinEnabled'
    | 'syncDataCategories'
    | 'syncDataChapters'
    | 'syncDataHistory'
    | 'syncDataManga'
    | 'syncDataTracking'
    | 'syncInterval'
    | 'syncYomiApiKey'
    | 'syncYomiEnabled'
    | 'syncYomiHost'
    | 'systemTrayEnabled'
    | 'timeClearEnabled'
    | 'updateMangas'
    | 'useHikariConnectionPool'
    | 'webUIChannel'
    | 'webUIFlavor'
    | 'webUIInterface'
    | 'webUIUpdateCheckInterval'
    | SettingsTypeKeySpecifier
)[];
export type SettingsTypeFieldPolicy = {
    authMode?: FieldPolicy<any> | FieldReadFunction<any>;
    authPassword?: FieldPolicy<any> | FieldReadFunction<any>;
    authUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeCategories?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeClientData?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeHistory?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeManga?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeServerSettings?: FieldPolicy<any> | FieldReadFunction<any>;
    autoBackupIncludeTracking?: FieldPolicy<any> | FieldReadFunction<any>;
    autoDownloadAheadLimit?: FieldPolicy<any> | FieldReadFunction<any>;
    autoDownloadIgnoreReUploads?: FieldPolicy<any> | FieldReadFunction<any>;
    autoDownloadNewChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    autoDownloadNewChaptersLimit?: FieldPolicy<any> | FieldReadFunction<any>;
    backupInterval?: FieldPolicy<any> | FieldReadFunction<any>;
    backupPath?: FieldPolicy<any> | FieldReadFunction<any>;
    backupTTL?: FieldPolicy<any> | FieldReadFunction<any>;
    backupTime?: FieldPolicy<any> | FieldReadFunction<any>;
    basicAuthEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    basicAuthPassword?: FieldPolicy<any> | FieldReadFunction<any>;
    basicAuthUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    databasePassword?: FieldPolicy<any> | FieldReadFunction<any>;
    databaseType?: FieldPolicy<any> | FieldReadFunction<any>;
    databaseUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    databaseUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    debugLogsEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    doctorEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    doctorSchedule?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadAsCbz?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadConversions?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadsPath?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesAutoSuggestMerges?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesBackgroundRefresh?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesBlockSequels?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesMergeSameSourceParts?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesMinThreshold?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesSensitivityPreset?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesStrongThreshold?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesUseThumbnailHash?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesUseTrackerMatching?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightAlias?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightChapter?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightCoreTitle?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightThumbnail?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightTitle?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightToken?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightTracker?: FieldPolicy<any> | FieldReadFunction<any>;
    duplicatesWeightUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    electronPath?: FieldPolicy<any> | FieldReadFunction<any>;
    excludeCompleted?: FieldPolicy<any> | FieldReadFunction<any>;
    excludeEntryWithUnreadChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    excludeNotStarted?: FieldPolicy<any> | FieldReadFunction<any>;
    excludeUnreadChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    extensionRepos?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrAsResponseFallback?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrSessionName?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrSessionTtl?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrTimeout?: FieldPolicy<any> | FieldReadFunction<any>;
    flareSolverrUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    forkStockMode?: FieldPolicy<any> | FieldReadFunction<any>;
    globalUpdateInterval?: FieldPolicy<any> | FieldReadFunction<any>;
    gqlDebugLogsEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    initialOpenInBrowserEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    ip?: FieldPolicy<any> | FieldReadFunction<any>;
    jwtAudience?: FieldPolicy<any> | FieldReadFunction<any>;
    jwtRefreshExpiry?: FieldPolicy<any> | FieldReadFunction<any>;
    jwtTokenExpiry?: FieldPolicy<any> | FieldReadFunction<any>;
    kcefEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncChecksumMethod?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncDeviceId?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncPercentageTolerance?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncServerUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncStrategy?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncStrategyBackward?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncStrategyForward?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncUserkey?: FieldPolicy<any> | FieldReadFunction<any>;
    koreaderSyncUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    lifecycleConfirmPurgeText?: FieldPolicy<any> | FieldReadFunction<any>;
    lifecycleRestoreSourcesOnRemoveMerged?: FieldPolicy<any> | FieldReadFunction<any>;
    lifecycleTrashEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    lifecycleTrashRetentionDays?: FieldPolicy<any> | FieldReadFunction<any>;
    localSourcePath?: FieldPolicy<any> | FieldReadFunction<any>;
    maxLogFileSize?: FieldPolicy<any> | FieldReadFunction<any>;
    maxLogFiles?: FieldPolicy<any> | FieldReadFunction<any>;
    maxLogFolderSize?: FieldPolicy<any> | FieldReadFunction<any>;
    maxSourcesInParallel?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeBackupEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeBackupFlattenExport?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeChapterDisplay?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeChapterLevelEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeDedupeStrategy?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeDefaultMode?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeDetectRemovedChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeDownloadOnceForMirrors?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeExcludeFromSync?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeFallbackSourcesEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeMinimumSources?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeOfflineMode?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeOpdsVisibility?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeSplitRevalidateOnUpdate?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeTrackerPolicy?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeUnnumberedChapterMatching?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeUpdateIsolateSourceFailures?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeUpdateReapplyPlan?: FieldPolicy<any> | FieldReadFunction<any>;
    migrationBlockMergedSources?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsCbzMimetype?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsChapterSortOrder?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsEnablePageReadProgress?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsItemsPerPage?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsMarkAsReadOnDownload?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsShowOnlyDownloadedChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsShowOnlyUnreadChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsSkipChapterMetadataFeed?: FieldPolicy<any> | FieldReadFunction<any>;
    opdsUseBinaryFileSizes?: FieldPolicy<any> | FieldReadFunction<any>;
    port?: FieldPolicy<any> | FieldReadFunction<any>;
    progressBookmarkPolicy?: FieldPolicy<any> | FieldReadFunction<any>;
    progressConflictPolicy?: FieldPolicy<any> | FieldReadFunction<any>;
    progressDirection?: FieldPolicy<any> | FieldReadFunction<any>;
    progressReadIsMonotonic?: FieldPolicy<any> | FieldReadFunction<any>;
    progressSyncEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexAdoptMode?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexAllowFuzzy?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexDefaultDryRun?: FieldPolicy<any> | FieldReadFunction<any>;
    reindexEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    serveConversions?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyHost?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyPassword?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyPort?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyUsername?: FieldPolicy<any> | FieldReadFunction<any>;
    socksProxyVersion?: FieldPolicy<any> | FieldReadFunction<any>;
    sourcePinEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataCategories?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataHistory?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataManga?: FieldPolicy<any> | FieldReadFunction<any>;
    syncDataTracking?: FieldPolicy<any> | FieldReadFunction<any>;
    syncInterval?: FieldPolicy<any> | FieldReadFunction<any>;
    syncYomiApiKey?: FieldPolicy<any> | FieldReadFunction<any>;
    syncYomiEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    syncYomiHost?: FieldPolicy<any> | FieldReadFunction<any>;
    systemTrayEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    timeClearEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
    updateMangas?: FieldPolicy<any> | FieldReadFunction<any>;
    useHikariConnectionPool?: FieldPolicy<any> | FieldReadFunction<any>;
    webUIChannel?: FieldPolicy<any> | FieldReadFunction<any>;
    webUIFlavor?: FieldPolicy<any> | FieldReadFunction<any>;
    webUIInterface?: FieldPolicy<any> | FieldReadFunction<any>;
    webUIUpdateCheckInterval?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SortFilterKeySpecifier = ('default' | 'name' | 'values' | SortFilterKeySpecifier)[];
export type SortFilterFieldPolicy = {
    default?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    values?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SortSelectionKeySpecifier = ('ascending' | 'index' | SortSelectionKeySpecifier)[];
export type SortSelectionFieldPolicy = {
    ascending?: FieldPolicy<any> | FieldReadFunction<any>;
    index?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SourceEdgeKeySpecifier = ('cursor' | 'node' | SourceEdgeKeySpecifier)[];
export type SourceEdgeFieldPolicy = {
    cursor?: FieldPolicy<any> | FieldReadFunction<any>;
    node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SourceMetaTypeKeySpecifier = ('key' | 'source' | 'sourceId' | 'value' | SourceMetaTypeKeySpecifier)[];
export type SourceMetaTypeFieldPolicy = {
    key?: FieldPolicy<any> | FieldReadFunction<any>;
    source?: FieldPolicy<any> | FieldReadFunction<any>;
    sourceId?: FieldPolicy<any> | FieldReadFunction<any>;
    value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SourceNodeListKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | 'totalCount' | SourceNodeListKeySpecifier)[];
export type SourceNodeListFieldPolicy = {
    edges?: FieldPolicy<any> | FieldReadFunction<any>;
    nodes?: FieldPolicy<any> | FieldReadFunction<any>;
    pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SourceTypeKeySpecifier = (
    | 'baseUrl'
    | 'contentWarning'
    | 'displayName'
    | 'extension'
    | 'filters'
    | 'homeUrl'
    | 'iconUrl'
    | 'id'
    | 'isConfigurable'
    | 'isNsfw'
    | 'lang'
    | 'manga'
    | 'meta'
    | 'name'
    | 'preferences'
    | 'supportsLatest'
    | SourceTypeKeySpecifier
)[];
export type SourceTypeFieldPolicy = {
    baseUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    contentWarning?: FieldPolicy<any> | FieldReadFunction<any>;
    displayName?: FieldPolicy<any> | FieldReadFunction<any>;
    extension?: FieldPolicy<any> | FieldReadFunction<any>;
    filters?: FieldPolicy<any> | FieldReadFunction<any>;
    homeUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    iconUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    id?: FieldPolicy<any> | FieldReadFunction<any>;
    isConfigurable?: FieldPolicy<any> | FieldReadFunction<any>;
    isNsfw?: FieldPolicy<any> | FieldReadFunction<any>;
    lang?: FieldPolicy<any> | FieldReadFunction<any>;
    manga?: FieldPolicy<any> | FieldReadFunction<any>;
    meta?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    preferences?: FieldPolicy<any> | FieldReadFunction<any>;
    supportsLatest?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SplitSeriesPayloadKeySpecifier = (
    | 'chapterCounts'
    | 'clientMutationId'
    | 'createdMangaIds'
    | SplitSeriesPayloadKeySpecifier
)[];
export type SplitSeriesPayloadFieldPolicy = {
    chapterCounts?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    createdMangaIds?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StartDownloaderPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'downloadStatus'
    | StartDownloaderPayloadKeySpecifier
)[];
export type StartDownloaderPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadStatus?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StartSyncPayloadKeySpecifier = ('clientMutationId' | 'result' | StartSyncPayloadKeySpecifier)[];
export type StartSyncPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    result?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StopDownloaderPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'downloadStatus'
    | StopDownloaderPayloadKeySpecifier
)[];
export type StopDownloaderPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadStatus?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SubscriptionKeySpecifier = (
    | 'downloadChanged'
    | 'downloadStatusChanged'
    | 'libraryUpdateStatusChanged'
    | 'mergeProgress'
    | 'syncStatusChanged'
    | 'updateStatusChanged'
    | 'webUIUpdateStatusChange'
    | SubscriptionKeySpecifier
)[];
export type SubscriptionFieldPolicy = {
    downloadChanged?: FieldPolicy<any> | FieldReadFunction<any>;
    downloadStatusChanged?: FieldPolicy<any> | FieldReadFunction<any>;
    libraryUpdateStatusChanged?: FieldPolicy<any> | FieldReadFunction<any>;
    mergeProgress?: FieldPolicy<any> | FieldReadFunction<any>;
    syncStatusChanged?: FieldPolicy<any> | FieldReadFunction<any>;
    updateStatusChanged?: FieldPolicy<any> | FieldReadFunction<any>;
    webUIUpdateStatusChange?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SwitchPreferenceKeySpecifier = (
    | 'currentValue'
    | 'default'
    | 'enabled'
    | 'key'
    | 'summary'
    | 'title'
    | 'visible'
    | SwitchPreferenceKeySpecifier
)[];
export type SwitchPreferenceFieldPolicy = {
    currentValue?: FieldPolicy<any> | FieldReadFunction<any>;
    default?: FieldPolicy<any> | FieldReadFunction<any>;
    enabled?: FieldPolicy<any> | FieldReadFunction<any>;
    key?: FieldPolicy<any> | FieldReadFunction<any>;
    summary?: FieldPolicy<any> | FieldReadFunction<any>;
    title?: FieldPolicy<any> | FieldReadFunction<any>;
    visible?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SyncConflictInfoTypeKeySpecifier = ('deviceName' | 'remotePage' | SyncConflictInfoTypeKeySpecifier)[];
export type SyncConflictInfoTypeFieldPolicy = {
    deviceName?: FieldPolicy<any> | FieldReadFunction<any>;
    remotePage?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SyncStatusKeySpecifier = (
    | 'backupRestoreId'
    | 'endDate'
    | 'errorMessage'
    | 'startDate'
    | 'state'
    | SyncStatusKeySpecifier
)[];
export type SyncStatusFieldPolicy = {
    backupRestoreId?: FieldPolicy<any> | FieldReadFunction<any>;
    endDate?: FieldPolicy<any> | FieldReadFunction<any>;
    errorMessage?: FieldPolicy<any> | FieldReadFunction<any>;
    startDate?: FieldPolicy<any> | FieldReadFunction<any>;
    state?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TextFilterKeySpecifier = ('default' | 'name' | TextFilterKeySpecifier)[];
export type TextFilterFieldPolicy = {
    default?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TrackProgressPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'trackRecords'
    | TrackProgressPayloadKeySpecifier
)[];
export type TrackProgressPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    trackRecords?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TrackRecordEdgeKeySpecifier = ('cursor' | 'node' | TrackRecordEdgeKeySpecifier)[];
export type TrackRecordEdgeFieldPolicy = {
    cursor?: FieldPolicy<any> | FieldReadFunction<any>;
    node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TrackRecordNodeListKeySpecifier = (
    | 'edges'
    | 'nodes'
    | 'pageInfo'
    | 'totalCount'
    | TrackRecordNodeListKeySpecifier
)[];
export type TrackRecordNodeListFieldPolicy = {
    edges?: FieldPolicy<any> | FieldReadFunction<any>;
    nodes?: FieldPolicy<any> | FieldReadFunction<any>;
    pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TrackRecordTypeKeySpecifier = (
    | 'displayScore'
    | 'finishDate'
    | 'id'
    | 'lastChapterRead'
    | 'libraryId'
    | 'manga'
    | 'mangaId'
    | 'private'
    | 'remoteId'
    | 'remoteUrl'
    | 'score'
    | 'startDate'
    | 'status'
    | 'title'
    | 'totalChapters'
    | 'tracker'
    | 'trackerId'
    | TrackRecordTypeKeySpecifier
)[];
export type TrackRecordTypeFieldPolicy = {
    displayScore?: FieldPolicy<any> | FieldReadFunction<any>;
    finishDate?: FieldPolicy<any> | FieldReadFunction<any>;
    id?: FieldPolicy<any> | FieldReadFunction<any>;
    lastChapterRead?: FieldPolicy<any> | FieldReadFunction<any>;
    libraryId?: FieldPolicy<any> | FieldReadFunction<any>;
    manga?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaId?: FieldPolicy<any> | FieldReadFunction<any>;
    private?: FieldPolicy<any> | FieldReadFunction<any>;
    remoteId?: FieldPolicy<any> | FieldReadFunction<any>;
    remoteUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    score?: FieldPolicy<any> | FieldReadFunction<any>;
    startDate?: FieldPolicy<any> | FieldReadFunction<any>;
    status?: FieldPolicy<any> | FieldReadFunction<any>;
    title?: FieldPolicy<any> | FieldReadFunction<any>;
    totalChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    tracker?: FieldPolicy<any> | FieldReadFunction<any>;
    trackerId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TrackSearchTypeKeySpecifier = (
    | 'coverUrl'
    | 'displayScore'
    | 'finishedReadingDate'
    | 'id'
    | 'lastChapterRead'
    | 'libraryId'
    | 'private'
    | 'publishingStatus'
    | 'publishingType'
    | 'remoteId'
    | 'score'
    | 'startDate'
    | 'startedReadingDate'
    | 'status'
    | 'summary'
    | 'title'
    | 'totalChapters'
    | 'tracker'
    | 'trackerId'
    | 'trackingUrl'
    | TrackSearchTypeKeySpecifier
)[];
export type TrackSearchTypeFieldPolicy = {
    coverUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    displayScore?: FieldPolicy<any> | FieldReadFunction<any>;
    finishedReadingDate?: FieldPolicy<any> | FieldReadFunction<any>;
    id?: FieldPolicy<any> | FieldReadFunction<any>;
    lastChapterRead?: FieldPolicy<any> | FieldReadFunction<any>;
    libraryId?: FieldPolicy<any> | FieldReadFunction<any>;
    private?: FieldPolicy<any> | FieldReadFunction<any>;
    publishingStatus?: FieldPolicy<any> | FieldReadFunction<any>;
    publishingType?: FieldPolicy<any> | FieldReadFunction<any>;
    remoteId?: FieldPolicy<any> | FieldReadFunction<any>;
    score?: FieldPolicy<any> | FieldReadFunction<any>;
    startDate?: FieldPolicy<any> | FieldReadFunction<any>;
    startedReadingDate?: FieldPolicy<any> | FieldReadFunction<any>;
    status?: FieldPolicy<any> | FieldReadFunction<any>;
    summary?: FieldPolicy<any> | FieldReadFunction<any>;
    title?: FieldPolicy<any> | FieldReadFunction<any>;
    totalChapters?: FieldPolicy<any> | FieldReadFunction<any>;
    tracker?: FieldPolicy<any> | FieldReadFunction<any>;
    trackerId?: FieldPolicy<any> | FieldReadFunction<any>;
    trackingUrl?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TrackStatusTypeKeySpecifier = ('name' | 'value' | TrackStatusTypeKeySpecifier)[];
export type TrackStatusTypeFieldPolicy = {
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TrackerEdgeKeySpecifier = ('cursor' | 'node' | TrackerEdgeKeySpecifier)[];
export type TrackerEdgeFieldPolicy = {
    cursor?: FieldPolicy<any> | FieldReadFunction<any>;
    node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TrackerNodeListKeySpecifier = (
    | 'edges'
    | 'nodes'
    | 'pageInfo'
    | 'totalCount'
    | TrackerNodeListKeySpecifier
)[];
export type TrackerNodeListFieldPolicy = {
    edges?: FieldPolicy<any> | FieldReadFunction<any>;
    nodes?: FieldPolicy<any> | FieldReadFunction<any>;
    pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TrackerTypeKeySpecifier = (
    | 'authUrl'
    | 'icon'
    | 'id'
    | 'isLoggedIn'
    | 'isTokenExpired'
    | 'name'
    | 'scores'
    | 'statuses'
    | 'supportsPrivateTracking'
    | 'supportsReadingDates'
    | 'supportsTrackDeletion'
    | 'trackRecords'
    | TrackerTypeKeySpecifier
)[];
export type TrackerTypeFieldPolicy = {
    authUrl?: FieldPolicy<any> | FieldReadFunction<any>;
    icon?: FieldPolicy<any> | FieldReadFunction<any>;
    id?: FieldPolicy<any> | FieldReadFunction<any>;
    isLoggedIn?: FieldPolicy<any> | FieldReadFunction<any>;
    isTokenExpired?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
    scores?: FieldPolicy<any> | FieldReadFunction<any>;
    statuses?: FieldPolicy<any> | FieldReadFunction<any>;
    supportsPrivateTracking?: FieldPolicy<any> | FieldReadFunction<any>;
    supportsReadingDates?: FieldPolicy<any> | FieldReadFunction<any>;
    supportsTrackDeletion?: FieldPolicy<any> | FieldReadFunction<any>;
    trackRecords?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TriStateFilterKeySpecifier = ('default' | 'name' | TriStateFilterKeySpecifier)[];
export type TriStateFilterFieldPolicy = {
    default?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UnbindTrackPayloadKeySpecifier = ('clientMutationId' | 'trackRecord' | UnbindTrackPayloadKeySpecifier)[];
export type UnbindTrackPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    trackRecord?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateCategoriesPayloadKeySpecifier = (
    | 'categories'
    | 'clientMutationId'
    | UpdateCategoriesPayloadKeySpecifier
)[];
export type UpdateCategoriesPayloadFieldPolicy = {
    categories?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateCategoryMangaPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'updateStatus'
    | UpdateCategoryMangaPayloadKeySpecifier
)[];
export type UpdateCategoryMangaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    updateStatus?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateCategoryOrderPayloadKeySpecifier = (
    | 'categories'
    | 'clientMutationId'
    | UpdateCategoryOrderPayloadKeySpecifier
)[];
export type UpdateCategoryOrderPayloadFieldPolicy = {
    categories?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateCategoryPayloadKeySpecifier = ('category' | 'clientMutationId' | UpdateCategoryPayloadKeySpecifier)[];
export type UpdateCategoryPayloadFieldPolicy = {
    category?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateChapterPayloadKeySpecifier = ('chapter' | 'clientMutationId' | UpdateChapterPayloadKeySpecifier)[];
export type UpdateChapterPayloadFieldPolicy = {
    chapter?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateChaptersPayloadKeySpecifier = ('chapters' | 'clientMutationId' | UpdateChaptersPayloadKeySpecifier)[];
export type UpdateChaptersPayloadFieldPolicy = {
    chapters?: FieldPolicy<any> | FieldReadFunction<any>;
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateExtensionPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'extension'
    | UpdateExtensionPayloadKeySpecifier
)[];
export type UpdateExtensionPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    extension?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateExtensionsPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'extensions'
    | UpdateExtensionsPayloadKeySpecifier
)[];
export type UpdateExtensionsPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    extensions?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateLibraryMangaPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'updateStatus'
    | UpdateLibraryMangaPayloadKeySpecifier
)[];
export type UpdateLibraryMangaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    updateStatus?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateLibraryPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'updateStatus'
    | UpdateLibraryPayloadKeySpecifier
)[];
export type UpdateLibraryPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    updateStatus?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateMangaCategoriesPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'manga'
    | UpdateMangaCategoriesPayloadKeySpecifier
)[];
export type UpdateMangaCategoriesPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    manga?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateMangaPayloadKeySpecifier = ('clientMutationId' | 'manga' | UpdateMangaPayloadKeySpecifier)[];
export type UpdateMangaPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    manga?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateMangasCategoriesPayloadKeySpecifier = (
    | 'clientMutationId'
    | 'mangas'
    | UpdateMangasCategoriesPayloadKeySpecifier
)[];
export type UpdateMangasCategoriesPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    mangas?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateMangasPayloadKeySpecifier = ('clientMutationId' | 'mangas' | UpdateMangasPayloadKeySpecifier)[];
export type UpdateMangasPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    mangas?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateSourcePreferencePayloadKeySpecifier = (
    | 'clientMutationId'
    | 'preferences'
    | 'source'
    | UpdateSourcePreferencePayloadKeySpecifier
)[];
export type UpdateSourcePreferencePayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    preferences?: FieldPolicy<any> | FieldReadFunction<any>;
    source?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateStatusKeySpecifier = (
    | 'completeJobs'
    | 'failedJobs'
    | 'isRunning'
    | 'pendingJobs'
    | 'runningJobs'
    | 'skippedCategories'
    | 'skippedJobs'
    | 'updatingCategories'
    | UpdateStatusKeySpecifier
)[];
export type UpdateStatusFieldPolicy = {
    completeJobs?: FieldPolicy<any> | FieldReadFunction<any>;
    failedJobs?: FieldPolicy<any> | FieldReadFunction<any>;
    isRunning?: FieldPolicy<any> | FieldReadFunction<any>;
    pendingJobs?: FieldPolicy<any> | FieldReadFunction<any>;
    runningJobs?: FieldPolicy<any> | FieldReadFunction<any>;
    skippedCategories?: FieldPolicy<any> | FieldReadFunction<any>;
    skippedJobs?: FieldPolicy<any> | FieldReadFunction<any>;
    updatingCategories?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateStatusCategoryTypeKeySpecifier = ('categories' | UpdateStatusCategoryTypeKeySpecifier)[];
export type UpdateStatusCategoryTypeFieldPolicy = {
    categories?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateStatusTypeKeySpecifier = ('mangas' | UpdateStatusTypeKeySpecifier)[];
export type UpdateStatusTypeFieldPolicy = {
    mangas?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateStopPayloadKeySpecifier = ('clientMutationId' | UpdateStopPayloadKeySpecifier)[];
export type UpdateStopPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdateTrackPayloadKeySpecifier = ('clientMutationId' | 'trackRecord' | UpdateTrackPayloadKeySpecifier)[];
export type UpdateTrackPayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    trackRecord?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdaterJobsInfoTypeKeySpecifier = (
    | 'finishedJobs'
    | 'isRunning'
    | 'skippedCategoriesCount'
    | 'skippedMangasCount'
    | 'totalJobs'
    | UpdaterJobsInfoTypeKeySpecifier
)[];
export type UpdaterJobsInfoTypeFieldPolicy = {
    finishedJobs?: FieldPolicy<any> | FieldReadFunction<any>;
    isRunning?: FieldPolicy<any> | FieldReadFunction<any>;
    skippedCategoriesCount?: FieldPolicy<any> | FieldReadFunction<any>;
    skippedMangasCount?: FieldPolicy<any> | FieldReadFunction<any>;
    totalJobs?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UpdaterUpdatesKeySpecifier = (
    | 'categoryUpdates'
    | 'initial'
    | 'jobsInfo'
    | 'mangaUpdates'
    | 'omittedUpdates'
    | UpdaterUpdatesKeySpecifier
)[];
export type UpdaterUpdatesFieldPolicy = {
    categoryUpdates?: FieldPolicy<any> | FieldReadFunction<any>;
    initial?: FieldPolicy<any> | FieldReadFunction<any>;
    jobsInfo?: FieldPolicy<any> | FieldReadFunction<any>;
    mangaUpdates?: FieldPolicy<any> | FieldReadFunction<any>;
    omittedUpdates?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ValidateBackupResultKeySpecifier = (
    | 'missingSources'
    | 'missingTrackers'
    | ValidateBackupResultKeySpecifier
)[];
export type ValidateBackupResultFieldPolicy = {
    missingSources?: FieldPolicy<any> | FieldReadFunction<any>;
    missingTrackers?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ValidateBackupSourceKeySpecifier = ('id' | 'name' | ValidateBackupSourceKeySpecifier)[];
export type ValidateBackupSourceFieldPolicy = {
    id?: FieldPolicy<any> | FieldReadFunction<any>;
    name?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ValidateBackupTrackerKeySpecifier = ('name' | ValidateBackupTrackerKeySpecifier)[];
export type ValidateBackupTrackerFieldPolicy = {
    name?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WebUIUpdateCheckKeySpecifier = ('channel' | 'tag' | 'updateAvailable' | WebUIUpdateCheckKeySpecifier)[];
export type WebUIUpdateCheckFieldPolicy = {
    channel?: FieldPolicy<any> | FieldReadFunction<any>;
    tag?: FieldPolicy<any> | FieldReadFunction<any>;
    updateAvailable?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WebUIUpdateInfoKeySpecifier = ('channel' | 'tag' | WebUIUpdateInfoKeySpecifier)[];
export type WebUIUpdateInfoFieldPolicy = {
    channel?: FieldPolicy<any> | FieldReadFunction<any>;
    tag?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WebUIUpdatePayloadKeySpecifier = ('clientMutationId' | 'updateStatus' | WebUIUpdatePayloadKeySpecifier)[];
export type WebUIUpdatePayloadFieldPolicy = {
    clientMutationId?: FieldPolicy<any> | FieldReadFunction<any>;
    updateStatus?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WebUIUpdateStatusKeySpecifier = ('info' | 'progress' | 'state' | WebUIUpdateStatusKeySpecifier)[];
export type WebUIUpdateStatusFieldPolicy = {
    info?: FieldPolicy<any> | FieldReadFunction<any>;
    progress?: FieldPolicy<any> | FieldReadFunction<any>;
    state?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StrictTypedTypePolicies = {
    AboutServerPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | AboutServerPayloadKeySpecifier | (() => undefined | AboutServerPayloadKeySpecifier);
        fields?: AboutServerPayloadFieldPolicy;
    };
    AboutWebUI?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | AboutWebUIKeySpecifier | (() => undefined | AboutWebUIKeySpecifier);
        fields?: AboutWebUIFieldPolicy;
    };
    AddExtensionStorePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | AddExtensionStorePayloadKeySpecifier
            | (() => undefined | AddExtensionStorePayloadKeySpecifier);
        fields?: AddExtensionStorePayloadFieldPolicy;
    };
    BackupRestoreStatus?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | BackupRestoreStatusKeySpecifier | (() => undefined | BackupRestoreStatusKeySpecifier);
        fields?: BackupRestoreStatusFieldPolicy;
    };
    BindTrackPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | BindTrackPayloadKeySpecifier | (() => undefined | BindTrackPayloadKeySpecifier);
        fields?: BindTrackPayloadFieldPolicy;
    };
    BindTrackRecordPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | BindTrackRecordPayloadKeySpecifier | (() => undefined | BindTrackRecordPayloadKeySpecifier);
        fields?: BindTrackRecordPayloadFieldPolicy;
    };
    CategoryEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | CategoryEdgeKeySpecifier | (() => undefined | CategoryEdgeKeySpecifier);
        fields?: CategoryEdgeFieldPolicy;
    };
    CategoryMetaType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | CategoryMetaTypeKeySpecifier | (() => undefined | CategoryMetaTypeKeySpecifier);
        fields?: CategoryMetaTypeFieldPolicy;
    };
    CategoryNodeList?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | CategoryNodeListKeySpecifier | (() => undefined | CategoryNodeListKeySpecifier);
        fields?: CategoryNodeListFieldPolicy;
    };
    CategoryType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | CategoryTypeKeySpecifier | (() => undefined | CategoryTypeKeySpecifier);
        fields?: CategoryTypeFieldPolicy;
    };
    CategoryUpdateType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | CategoryUpdateTypeKeySpecifier | (() => undefined | CategoryUpdateTypeKeySpecifier);
        fields?: CategoryUpdateTypeFieldPolicy;
    };
    ChapterEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ChapterEdgeKeySpecifier | (() => undefined | ChapterEdgeKeySpecifier);
        fields?: ChapterEdgeFieldPolicy;
    };
    ChapterMetaType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ChapterMetaTypeKeySpecifier | (() => undefined | ChapterMetaTypeKeySpecifier);
        fields?: ChapterMetaTypeFieldPolicy;
    };
    ChapterNodeList?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ChapterNodeListKeySpecifier | (() => undefined | ChapterNodeListKeySpecifier);
        fields?: ChapterNodeListFieldPolicy;
    };
    ChapterType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ChapterTypeKeySpecifier | (() => undefined | ChapterTypeKeySpecifier);
        fields?: ChapterTypeFieldPolicy;
    };
    CheckBoxFilter?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | CheckBoxFilterKeySpecifier | (() => undefined | CheckBoxFilterKeySpecifier);
        fields?: CheckBoxFilterFieldPolicy;
    };
    CheckBoxPreference?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | CheckBoxPreferenceKeySpecifier | (() => undefined | CheckBoxPreferenceKeySpecifier);
        fields?: CheckBoxPreferenceFieldPolicy;
    };
    CheckForServerUpdatesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | CheckForServerUpdatesPayloadKeySpecifier
            | (() => undefined | CheckForServerUpdatesPayloadKeySpecifier);
        fields?: CheckForServerUpdatesPayloadFieldPolicy;
    };
    ClearCachedImagesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ClearCachedImagesPayloadKeySpecifier
            | (() => undefined | ClearCachedImagesPayloadKeySpecifier);
        fields?: ClearCachedImagesPayloadFieldPolicy;
    };
    ClearCookiesAndCachePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ClearCookiesAndCachePayloadKeySpecifier
            | (() => undefined | ClearCookiesAndCachePayloadKeySpecifier);
        fields?: ClearCookiesAndCachePayloadFieldPolicy;
    };
    ClearDownloaderPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ClearDownloaderPayloadKeySpecifier | (() => undefined | ClearDownloaderPayloadKeySpecifier);
        fields?: ClearDownloaderPayloadFieldPolicy;
    };
    ClearTimeRangePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ClearTimeRangePayloadKeySpecifier | (() => undefined | ClearTimeRangePayloadKeySpecifier);
        fields?: ClearTimeRangePayloadFieldPolicy;
    };
    ConfirmPurgePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ConfirmPurgePayloadKeySpecifier | (() => undefined | ConfirmPurgePayloadKeySpecifier);
        fields?: ConfirmPurgePayloadFieldPolicy;
    };
    CreateBackupPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | CreateBackupPayloadKeySpecifier | (() => undefined | CreateBackupPayloadKeySpecifier);
        fields?: CreateBackupPayloadFieldPolicy;
    };
    CreateCategoryPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | CreateCategoryPayloadKeySpecifier | (() => undefined | CreateCategoryPayloadKeySpecifier);
        fields?: CreateCategoryPayloadFieldPolicy;
    };
    CreateMergePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | CreateMergePayloadKeySpecifier | (() => undefined | CreateMergePayloadKeySpecifier);
        fields?: CreateMergePayloadFieldPolicy;
    };
    CreateMergesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | CreateMergesPayloadKeySpecifier | (() => undefined | CreateMergesPayloadKeySpecifier);
        fields?: CreateMergesPayloadFieldPolicy;
    };
    DeleteCategoryMetaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DeleteCategoryMetaPayloadKeySpecifier
            | (() => undefined | DeleteCategoryMetaPayloadKeySpecifier);
        fields?: DeleteCategoryMetaPayloadFieldPolicy;
    };
    DeleteCategoryMetasPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DeleteCategoryMetasPayloadKeySpecifier
            | (() => undefined | DeleteCategoryMetasPayloadKeySpecifier);
        fields?: DeleteCategoryMetasPayloadFieldPolicy;
    };
    DeleteCategoryPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | DeleteCategoryPayloadKeySpecifier | (() => undefined | DeleteCategoryPayloadKeySpecifier);
        fields?: DeleteCategoryPayloadFieldPolicy;
    };
    DeleteChapterMetaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DeleteChapterMetaPayloadKeySpecifier
            | (() => undefined | DeleteChapterMetaPayloadKeySpecifier);
        fields?: DeleteChapterMetaPayloadFieldPolicy;
    };
    DeleteChapterMetasPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DeleteChapterMetasPayloadKeySpecifier
            | (() => undefined | DeleteChapterMetasPayloadKeySpecifier);
        fields?: DeleteChapterMetasPayloadFieldPolicy;
    };
    DeleteDownloadedChapterPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DeleteDownloadedChapterPayloadKeySpecifier
            | (() => undefined | DeleteDownloadedChapterPayloadKeySpecifier);
        fields?: DeleteDownloadedChapterPayloadFieldPolicy;
    };
    DeleteDownloadedChaptersPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DeleteDownloadedChaptersPayloadKeySpecifier
            | (() => undefined | DeleteDownloadedChaptersPayloadKeySpecifier);
        fields?: DeleteDownloadedChaptersPayloadFieldPolicy;
    };
    DeleteGlobalMetaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DeleteGlobalMetaPayloadKeySpecifier
            | (() => undefined | DeleteGlobalMetaPayloadKeySpecifier);
        fields?: DeleteGlobalMetaPayloadFieldPolicy;
    };
    DeleteGlobalMetasPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DeleteGlobalMetasPayloadKeySpecifier
            | (() => undefined | DeleteGlobalMetasPayloadKeySpecifier);
        fields?: DeleteGlobalMetasPayloadFieldPolicy;
    };
    DeleteMangaMetaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | DeleteMangaMetaPayloadKeySpecifier | (() => undefined | DeleteMangaMetaPayloadKeySpecifier);
        fields?: DeleteMangaMetaPayloadFieldPolicy;
    };
    DeleteMangaMetasPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DeleteMangaMetasPayloadKeySpecifier
            | (() => undefined | DeleteMangaMetasPayloadKeySpecifier);
        fields?: DeleteMangaMetasPayloadFieldPolicy;
    };
    DeleteMergePresetPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DeleteMergePresetPayloadKeySpecifier
            | (() => undefined | DeleteMergePresetPayloadKeySpecifier);
        fields?: DeleteMergePresetPayloadFieldPolicy;
    };
    DeleteSourceMetaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DeleteSourceMetaPayloadKeySpecifier
            | (() => undefined | DeleteSourceMetaPayloadKeySpecifier);
        fields?: DeleteSourceMetaPayloadFieldPolicy;
    };
    DeleteSourceMetasPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DeleteSourceMetasPayloadKeySpecifier
            | (() => undefined | DeleteSourceMetasPayloadKeySpecifier);
        fields?: DeleteSourceMetasPayloadFieldPolicy;
    };
    DequeueChapterDownloadPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DequeueChapterDownloadPayloadKeySpecifier
            | (() => undefined | DequeueChapterDownloadPayloadKeySpecifier);
        fields?: DequeueChapterDownloadPayloadFieldPolicy;
    };
    DequeueChapterDownloadsPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DequeueChapterDownloadsPayloadKeySpecifier
            | (() => undefined | DequeueChapterDownloadsPayloadKeySpecifier);
        fields?: DequeueChapterDownloadsPayloadFieldPolicy;
    };
    DoctorRunPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | DoctorRunPayloadKeySpecifier | (() => undefined | DoctorRunPayloadKeySpecifier);
        fields?: DoctorRunPayloadFieldPolicy;
    };
    DownloadEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | DownloadEdgeKeySpecifier | (() => undefined | DownloadEdgeKeySpecifier);
        fields?: DownloadEdgeFieldPolicy;
    };
    DownloadMergedMangaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | DownloadMergedMangaPayloadKeySpecifier
            | (() => undefined | DownloadMergedMangaPayloadKeySpecifier);
        fields?: DownloadMergedMangaPayloadFieldPolicy;
    };
    DownloadNodeList?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | DownloadNodeListKeySpecifier | (() => undefined | DownloadNodeListKeySpecifier);
        fields?: DownloadNodeListFieldPolicy;
    };
    DownloadStatus?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | DownloadStatusKeySpecifier | (() => undefined | DownloadStatusKeySpecifier);
        fields?: DownloadStatusFieldPolicy;
    };
    DownloadType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | DownloadTypeKeySpecifier | (() => undefined | DownloadTypeKeySpecifier);
        fields?: DownloadTypeFieldPolicy;
    };
    DownloadUpdate?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | DownloadUpdateKeySpecifier | (() => undefined | DownloadUpdateKeySpecifier);
        fields?: DownloadUpdateFieldPolicy;
    };
    DownloadUpdates?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | DownloadUpdatesKeySpecifier | (() => undefined | DownloadUpdatesKeySpecifier);
        fields?: DownloadUpdatesFieldPolicy;
    };
    Edge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | EdgeKeySpecifier | (() => undefined | EdgeKeySpecifier);
        fields?: EdgeFieldPolicy;
    };
    EditTextPreference?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | EditTextPreferenceKeySpecifier | (() => undefined | EditTextPreferenceKeySpecifier);
        fields?: EditTextPreferenceFieldPolicy;
    };
    EnqueueChapterDownloadPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | EnqueueChapterDownloadPayloadKeySpecifier
            | (() => undefined | EnqueueChapterDownloadPayloadKeySpecifier);
        fields?: EnqueueChapterDownloadPayloadFieldPolicy;
    };
    EnqueueChapterDownloadsPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | EnqueueChapterDownloadsPayloadKeySpecifier
            | (() => undefined | EnqueueChapterDownloadsPayloadKeySpecifier);
        fields?: EnqueueChapterDownloadsPayloadFieldPolicy;
    };
    ExtensionEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ExtensionEdgeKeySpecifier | (() => undefined | ExtensionEdgeKeySpecifier);
        fields?: ExtensionEdgeFieldPolicy;
    };
    ExtensionNodeList?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ExtensionNodeListKeySpecifier | (() => undefined | ExtensionNodeListKeySpecifier);
        fields?: ExtensionNodeListFieldPolicy;
    };
    ExtensionStoreEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ExtensionStoreEdgeKeySpecifier | (() => undefined | ExtensionStoreEdgeKeySpecifier);
        fields?: ExtensionStoreEdgeFieldPolicy;
    };
    ExtensionStoreNodeList?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ExtensionStoreNodeListKeySpecifier | (() => undefined | ExtensionStoreNodeListKeySpecifier);
        fields?: ExtensionStoreNodeListFieldPolicy;
    };
    ExtensionStoreType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ExtensionStoreTypeKeySpecifier | (() => undefined | ExtensionStoreTypeKeySpecifier);
        fields?: ExtensionStoreTypeFieldPolicy;
    };
    ExtensionType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ExtensionTypeKeySpecifier | (() => undefined | ExtensionTypeKeySpecifier);
        fields?: ExtensionTypeFieldPolicy;
    };
    FetchChapterPagesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | FetchChapterPagesPayloadKeySpecifier
            | (() => undefined | FetchChapterPagesPayloadKeySpecifier);
        fields?: FetchChapterPagesPayloadFieldPolicy;
    };
    FetchChaptersPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | FetchChaptersPayloadKeySpecifier | (() => undefined | FetchChaptersPayloadKeySpecifier);
        fields?: FetchChaptersPayloadFieldPolicy;
    };
    FetchExtensionsPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | FetchExtensionsPayloadKeySpecifier | (() => undefined | FetchExtensionsPayloadKeySpecifier);
        fields?: FetchExtensionsPayloadFieldPolicy;
    };
    FetchMangaAndChaptersPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | FetchMangaAndChaptersPayloadKeySpecifier
            | (() => undefined | FetchMangaAndChaptersPayloadKeySpecifier);
        fields?: FetchMangaAndChaptersPayloadFieldPolicy;
    };
    FetchMangaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | FetchMangaPayloadKeySpecifier | (() => undefined | FetchMangaPayloadKeySpecifier);
        fields?: FetchMangaPayloadFieldPolicy;
    };
    FetchSourceMangaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | FetchSourceMangaPayloadKeySpecifier
            | (() => undefined | FetchSourceMangaPayloadKeySpecifier);
        fields?: FetchSourceMangaPayloadFieldPolicy;
    };
    FetchTrackPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | FetchTrackPayloadKeySpecifier | (() => undefined | FetchTrackPayloadKeySpecifier);
        fields?: FetchTrackPayloadFieldPolicy;
    };
    ForkAutoMergeGroupType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkAutoMergeGroupTypeKeySpecifier | (() => undefined | ForkAutoMergeGroupTypeKeySpecifier);
        fields?: ForkAutoMergeGroupTypeFieldPolicy;
    };
    ForkAutoMergeMemberType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ForkAutoMergeMemberTypeKeySpecifier
            | (() => undefined | ForkAutoMergeMemberTypeKeySpecifier);
        fields?: ForkAutoMergeMemberTypeFieldPolicy;
    };
    ForkAutoMergePairType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkAutoMergePairTypeKeySpecifier | (() => undefined | ForkAutoMergePairTypeKeySpecifier);
        fields?: ForkAutoMergePairTypeFieldPolicy;
    };
    ForkAutoMergePlanType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkAutoMergePlanTypeKeySpecifier | (() => undefined | ForkAutoMergePlanTypeKeySpecifier);
        fields?: ForkAutoMergePlanTypeFieldPolicy;
    };
    ForkAutoMergeStatsType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkAutoMergeStatsTypeKeySpecifier | (() => undefined | ForkAutoMergeStatsTypeKeySpecifier);
        fields?: ForkAutoMergeStatsTypeFieldPolicy;
    };
    ForkBatchMergeResultType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ForkBatchMergeResultTypeKeySpecifier
            | (() => undefined | ForkBatchMergeResultTypeKeySpecifier);
        fields?: ForkBatchMergeResultTypeFieldPolicy;
    };
    ForkChapterFilterType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkChapterFilterTypeKeySpecifier | (() => undefined | ForkChapterFilterTypeKeySpecifier);
        fields?: ForkChapterFilterTypeFieldPolicy;
    };
    ForkChapterLinkType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkChapterLinkTypeKeySpecifier | (() => undefined | ForkChapterLinkTypeKeySpecifier);
        fields?: ForkChapterLinkTypeFieldPolicy;
    };
    ForkCountPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkCountPayloadKeySpecifier | (() => undefined | ForkCountPayloadKeySpecifier);
        fields?: ForkCountPayloadFieldPolicy;
    };
    ForkDoctorCountType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkDoctorCountTypeKeySpecifier | (() => undefined | ForkDoctorCountTypeKeySpecifier);
        fields?: ForkDoctorCountTypeFieldPolicy;
    };
    ForkDoctorIssueType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkDoctorIssueTypeKeySpecifier | (() => undefined | ForkDoctorIssueTypeKeySpecifier);
        fields?: ForkDoctorIssueTypeFieldPolicy;
    };
    ForkDoctorReportType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkDoctorReportTypeKeySpecifier | (() => undefined | ForkDoctorReportTypeKeySpecifier);
        fields?: ForkDoctorReportTypeFieldPolicy;
    };
    ForkDuplicateCandidateType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ForkDuplicateCandidateTypeKeySpecifier
            | (() => undefined | ForkDuplicateCandidateTypeKeySpecifier);
        fields?: ForkDuplicateCandidateTypeFieldPolicy;
    };
    ForkDuplicateSignalType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ForkDuplicateSignalTypeKeySpecifier
            | (() => undefined | ForkDuplicateSignalTypeKeySpecifier);
        fields?: ForkDuplicateSignalTypeFieldPolicy;
    };
    ForkJournalEntryType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkJournalEntryTypeKeySpecifier | (() => undefined | ForkJournalEntryTypeKeySpecifier);
        fields?: ForkJournalEntryTypeFieldPolicy;
    };
    ForkJournalPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkJournalPayloadKeySpecifier | (() => undefined | ForkJournalPayloadKeySpecifier);
        fields?: ForkJournalPayloadFieldPolicy;
    };
    ForkLifecyclePreviewType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ForkLifecyclePreviewTypeKeySpecifier
            | (() => undefined | ForkLifecyclePreviewTypeKeySpecifier);
        fields?: ForkLifecyclePreviewTypeFieldPolicy;
    };
    ForkLifecycleResultType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ForkLifecycleResultTypeKeySpecifier
            | (() => undefined | ForkLifecycleResultTypeKeySpecifier);
        fields?: ForkLifecycleResultTypeFieldPolicy;
    };
    ForkMangaStateType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkMangaStateTypeKeySpecifier | (() => undefined | ForkMangaStateTypeKeySpecifier);
        fields?: ForkMangaStateTypeFieldPolicy;
    };
    ForkMergeInfoType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkMergeInfoTypeKeySpecifier | (() => undefined | ForkMergeInfoTypeKeySpecifier);
        fields?: ForkMergeInfoTypeFieldPolicy;
    };
    ForkMergePlanEntryType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkMergePlanEntryTypeKeySpecifier | (() => undefined | ForkMergePlanEntryTypeKeySpecifier);
        fields?: ForkMergePlanEntryTypeFieldPolicy;
    };
    ForkMergePresetType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkMergePresetTypeKeySpecifier | (() => undefined | ForkMergePresetTypeKeySpecifier);
        fields?: ForkMergePresetTypeFieldPolicy;
    };
    ForkMergePreviewType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkMergePreviewTypeKeySpecifier | (() => undefined | ForkMergePreviewTypeKeySpecifier);
        fields?: ForkMergePreviewTypeFieldPolicy;
    };
    ForkMergeResultType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkMergeResultTypeKeySpecifier | (() => undefined | ForkMergeResultTypeKeySpecifier);
        fields?: ForkMergeResultTypeFieldPolicy;
    };
    ForkMergeSourceType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkMergeSourceTypeKeySpecifier | (() => undefined | ForkMergeSourceTypeKeySpecifier);
        fields?: ForkMergeSourceTypeFieldPolicy;
    };
    ForkMergeUpdateResultType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ForkMergeUpdateResultTypeKeySpecifier
            | (() => undefined | ForkMergeUpdateResultTypeKeySpecifier);
        fields?: ForkMergeUpdateResultTypeFieldPolicy;
    };
    ForkMigrationCheckType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkMigrationCheckTypeKeySpecifier | (() => undefined | ForkMigrationCheckTypeKeySpecifier);
        fields?: ForkMigrationCheckTypeFieldPolicy;
    };
    ForkPartDefinitionType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkPartDefinitionTypeKeySpecifier | (() => undefined | ForkPartDefinitionTypeKeySpecifier);
        fields?: ForkPartDefinitionTypeFieldPolicy;
    };
    ForkPlanConflictType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkPlanConflictTypeKeySpecifier | (() => undefined | ForkPlanConflictTypeKeySpecifier);
        fields?: ForkPlanConflictTypeFieldPolicy;
    };
    ForkPlanGapType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkPlanGapTypeKeySpecifier | (() => undefined | ForkPlanGapTypeKeySpecifier);
        fields?: ForkPlanGapTypeFieldPolicy;
    };
    ForkPreviewSourceType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkPreviewSourceTypeKeySpecifier | (() => undefined | ForkPreviewSourceTypeKeySpecifier);
        fields?: ForkPreviewSourceTypeFieldPolicy;
    };
    ForkPurgePreviewType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkPurgePreviewTypeKeySpecifier | (() => undefined | ForkPurgePreviewTypeKeySpecifier);
        fields?: ForkPurgePreviewTypeFieldPolicy;
    };
    ForkReconcilePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkReconcilePayloadKeySpecifier | (() => undefined | ForkReconcilePayloadKeySpecifier);
        fields?: ForkReconcilePayloadFieldPolicy;
    };
    ForkReconcileResultType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ForkReconcileResultTypeKeySpecifier
            | (() => undefined | ForkReconcileResultTypeKeySpecifier);
        fields?: ForkReconcileResultTypeFieldPolicy;
    };
    ForkReindexOrphanType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkReindexOrphanTypeKeySpecifier | (() => undefined | ForkReindexOrphanTypeKeySpecifier);
        fields?: ForkReindexOrphanTypeFieldPolicy;
    };
    ForkReindexReportType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkReindexReportTypeKeySpecifier | (() => undefined | ForkReindexReportTypeKeySpecifier);
        fields?: ForkReindexReportTypeFieldPolicy;
    };
    ForkSeriesFamilyMemberType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ForkSeriesFamilyMemberTypeKeySpecifier
            | (() => undefined | ForkSeriesFamilyMemberTypeKeySpecifier);
        fields?: ForkSeriesFamilyMemberTypeFieldPolicy;
    };
    ForkSeriesFamilyType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkSeriesFamilyTypeKeySpecifier | (() => undefined | ForkSeriesFamilyTypeKeySpecifier);
        fields?: ForkSeriesFamilyTypeFieldPolicy;
    };
    ForkSourceOffsetType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkSourceOffsetTypeKeySpecifier | (() => undefined | ForkSourceOffsetTypeKeySpecifier);
        fields?: ForkSourceOffsetTypeFieldPolicy;
    };
    ForkSourceUpdateResultType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ForkSourceUpdateResultTypeKeySpecifier
            | (() => undefined | ForkSourceUpdateResultTypeKeySpecifier);
        fields?: ForkSourceUpdateResultTypeFieldPolicy;
    };
    ForkTimeClearResultType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ForkTimeClearResultTypeKeySpecifier
            | (() => undefined | ForkTimeClearResultTypeKeySpecifier);
        fields?: ForkTimeClearResultTypeFieldPolicy;
    };
    ForkTimeClearStatusType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ForkTimeClearStatusTypeKeySpecifier
            | (() => undefined | ForkTimeClearStatusTypeKeySpecifier);
        fields?: ForkTimeClearStatusTypeFieldPolicy;
    };
    ForkTrashItemType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ForkTrashItemTypeKeySpecifier | (() => undefined | ForkTrashItemTypeKeySpecifier);
        fields?: ForkTrashItemTypeFieldPolicy;
    };
    GlobalMetaNodeList?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | GlobalMetaNodeListKeySpecifier | (() => undefined | GlobalMetaNodeListKeySpecifier);
        fields?: GlobalMetaNodeListFieldPolicy;
    };
    GlobalMetaType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | GlobalMetaTypeKeySpecifier | (() => undefined | GlobalMetaTypeKeySpecifier);
        fields?: GlobalMetaTypeFieldPolicy;
    };
    GroupFilter?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | GroupFilterKeySpecifier | (() => undefined | GroupFilterKeySpecifier);
        fields?: GroupFilterFieldPolicy;
    };
    HeaderFilter?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | HeaderFilterKeySpecifier | (() => undefined | HeaderFilterKeySpecifier);
        fields?: HeaderFilterFieldPolicy;
    };
    InstallExternalExtensionPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | InstallExternalExtensionPayloadKeySpecifier
            | (() => undefined | InstallExternalExtensionPayloadKeySpecifier);
        fields?: InstallExternalExtensionPayloadFieldPolicy;
    };
    JvmInfo?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | JvmInfoKeySpecifier | (() => undefined | JvmInfoKeySpecifier);
        fields?: JvmInfoFieldPolicy;
    };
    KoSyncConnectPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | KoSyncConnectPayloadKeySpecifier | (() => undefined | KoSyncConnectPayloadKeySpecifier);
        fields?: KoSyncConnectPayloadFieldPolicy;
    };
    KoSyncStatusPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | KoSyncStatusPayloadKeySpecifier | (() => undefined | KoSyncStatusPayloadKeySpecifier);
        fields?: KoSyncStatusPayloadFieldPolicy;
    };
    LastUpdateTimestampPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | LastUpdateTimestampPayloadKeySpecifier
            | (() => undefined | LastUpdateTimestampPayloadKeySpecifier);
        fields?: LastUpdateTimestampPayloadFieldPolicy;
    };
    LibraryUpdateStatus?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | LibraryUpdateStatusKeySpecifier | (() => undefined | LibraryUpdateStatusKeySpecifier);
        fields?: LibraryUpdateStatusFieldPolicy;
    };
    LifecycleActionPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | LifecycleActionPayloadKeySpecifier | (() => undefined | LifecycleActionPayloadKeySpecifier);
        fields?: LifecycleActionPayloadFieldPolicy;
    };
    ListPreference?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ListPreferenceKeySpecifier | (() => undefined | ListPreferenceKeySpecifier);
        fields?: ListPreferenceFieldPolicy;
    };
    LoginPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | LoginPayloadKeySpecifier | (() => undefined | LoginPayloadKeySpecifier);
        fields?: LoginPayloadFieldPolicy;
    };
    LoginTrackerCredentialsPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | LoginTrackerCredentialsPayloadKeySpecifier
            | (() => undefined | LoginTrackerCredentialsPayloadKeySpecifier);
        fields?: LoginTrackerCredentialsPayloadFieldPolicy;
    };
    LoginTrackerOAuthPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | LoginTrackerOAuthPayloadKeySpecifier
            | (() => undefined | LoginTrackerOAuthPayloadKeySpecifier);
        fields?: LoginTrackerOAuthPayloadFieldPolicy;
    };
    LogoutKoSyncAccountPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | LogoutKoSyncAccountPayloadKeySpecifier
            | (() => undefined | LogoutKoSyncAccountPayloadKeySpecifier);
        fields?: LogoutKoSyncAccountPayloadFieldPolicy;
    };
    LogoutTrackerPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | LogoutTrackerPayloadKeySpecifier | (() => undefined | LogoutTrackerPayloadKeySpecifier);
        fields?: LogoutTrackerPayloadFieldPolicy;
    };
    MangaEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | MangaEdgeKeySpecifier | (() => undefined | MangaEdgeKeySpecifier);
        fields?: MangaEdgeFieldPolicy;
    };
    MangaMetaType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | MangaMetaTypeKeySpecifier | (() => undefined | MangaMetaTypeKeySpecifier);
        fields?: MangaMetaTypeFieldPolicy;
    };
    MangaNodeList?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | MangaNodeListKeySpecifier | (() => undefined | MangaNodeListKeySpecifier);
        fields?: MangaNodeListFieldPolicy;
    };
    MangaType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | MangaTypeKeySpecifier | (() => undefined | MangaTypeKeySpecifier);
        fields?: MangaTypeFieldPolicy;
    };
    MangaUpdateType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | MangaUpdateTypeKeySpecifier | (() => undefined | MangaUpdateTypeKeySpecifier);
        fields?: MangaUpdateTypeFieldPolicy;
    };
    MergeHealthIssueType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | MergeHealthIssueTypeKeySpecifier | (() => undefined | MergeHealthIssueTypeKeySpecifier);
        fields?: MergeHealthIssueTypeFieldPolicy;
    };
    MergeHealthPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | MergeHealthPayloadKeySpecifier | (() => undefined | MergeHealthPayloadKeySpecifier);
        fields?: MergeHealthPayloadFieldPolicy;
    };
    MergeHealthResultType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | MergeHealthResultTypeKeySpecifier | (() => undefined | MergeHealthResultTypeKeySpecifier);
        fields?: MergeHealthResultTypeFieldPolicy;
    };
    MergeProgressType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | MergeProgressTypeKeySpecifier | (() => undefined | MergeProgressTypeKeySpecifier);
        fields?: MergeProgressTypeFieldPolicy;
    };
    MetaEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | MetaEdgeKeySpecifier | (() => undefined | MetaEdgeKeySpecifier);
        fields?: MetaEdgeFieldPolicy;
    };
    MetaType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | MetaTypeKeySpecifier | (() => undefined | MetaTypeKeySpecifier);
        fields?: MetaTypeFieldPolicy;
    };
    MultiSelectListPreference?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | MultiSelectListPreferenceKeySpecifier
            | (() => undefined | MultiSelectListPreferenceKeySpecifier);
        fields?: MultiSelectListPreferenceFieldPolicy;
    };
    Mutation?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier);
        fields?: MutationFieldPolicy;
    };
    NodeList?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | NodeListKeySpecifier | (() => undefined | NodeListKeySpecifier);
        fields?: NodeListFieldPolicy;
    };
    OSInfo?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | OSInfoKeySpecifier | (() => undefined | OSInfoKeySpecifier);
        fields?: OSInfoFieldPolicy;
    };
    PageInfo?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | PageInfoKeySpecifier | (() => undefined | PageInfoKeySpecifier);
        fields?: PageInfoFieldPolicy;
    };
    PartialSettingsType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | PartialSettingsTypeKeySpecifier | (() => undefined | PartialSettingsTypeKeySpecifier);
        fields?: PartialSettingsTypeFieldPolicy;
    };
    PauseTimeClearPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | PauseTimeClearPayloadKeySpecifier | (() => undefined | PauseTimeClearPayloadKeySpecifier);
        fields?: PauseTimeClearPayloadFieldPolicy;
    };
    PlatformInfo?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | PlatformInfoKeySpecifier | (() => undefined | PlatformInfoKeySpecifier);
        fields?: PlatformInfoFieldPolicy;
    };
    PreviewPurgePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | PreviewPurgePayloadKeySpecifier | (() => undefined | PreviewPurgePayloadKeySpecifier);
        fields?: PreviewPurgePayloadFieldPolicy;
    };
    PullKoSyncProgressPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | PullKoSyncProgressPayloadKeySpecifier
            | (() => undefined | PullKoSyncProgressPayloadKeySpecifier);
        fields?: PullKoSyncProgressPayloadFieldPolicy;
    };
    PushKoSyncProgressPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | PushKoSyncProgressPayloadKeySpecifier
            | (() => undefined | PushKoSyncProgressPayloadKeySpecifier);
        fields?: PushKoSyncProgressPayloadFieldPolicy;
    };
    Query?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier);
        fields?: QueryFieldPolicy;
    };
    RefreshLocalLibraryPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | RefreshLocalLibraryPayloadKeySpecifier
            | (() => undefined | RefreshLocalLibraryPayloadKeySpecifier);
        fields?: RefreshLocalLibraryPayloadFieldPolicy;
    };
    RefreshMergedMangaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | RefreshMergedMangaPayloadKeySpecifier
            | (() => undefined | RefreshMergedMangaPayloadKeySpecifier);
        fields?: RefreshMergedMangaPayloadFieldPolicy;
    };
    RefreshTokenPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | RefreshTokenPayloadKeySpecifier | (() => undefined | RefreshTokenPayloadKeySpecifier);
        fields?: RefreshTokenPayloadFieldPolicy;
    };
    ReindexAdoptPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ReindexAdoptPayloadKeySpecifier | (() => undefined | ReindexAdoptPayloadKeySpecifier);
        fields?: ReindexAdoptPayloadFieldPolicy;
    };
    ReindexScanPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ReindexScanPayloadKeySpecifier | (() => undefined | ReindexScanPayloadKeySpecifier);
        fields?: ReindexScanPayloadFieldPolicy;
    };
    RemoveExtensionStorePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | RemoveExtensionStorePayloadKeySpecifier
            | (() => undefined | RemoveExtensionStorePayloadKeySpecifier);
        fields?: RemoveExtensionStorePayloadFieldPolicy;
    };
    ReorderChapterDownloadPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | ReorderChapterDownloadPayloadKeySpecifier
            | (() => undefined | ReorderChapterDownloadPayloadKeySpecifier);
        fields?: ReorderChapterDownloadPayloadFieldPolicy;
    };
    ResetSettingsPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ResetSettingsPayloadKeySpecifier | (() => undefined | ResetSettingsPayloadKeySpecifier);
        fields?: ResetSettingsPayloadFieldPolicy;
    };
    RestoreBackupPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | RestoreBackupPayloadKeySpecifier | (() => undefined | RestoreBackupPayloadKeySpecifier);
        fields?: RestoreBackupPayloadFieldPolicy;
    };
    ResumeTimeClearPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ResumeTimeClearPayloadKeySpecifier | (() => undefined | ResumeTimeClearPayloadKeySpecifier);
        fields?: ResumeTimeClearPayloadFieldPolicy;
    };
    SaveMergePresetPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SaveMergePresetPayloadKeySpecifier | (() => undefined | SaveMergePresetPayloadKeySpecifier);
        fields?: SaveMergePresetPayloadFieldPolicy;
    };
    SearchTrackerPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SearchTrackerPayloadKeySpecifier | (() => undefined | SearchTrackerPayloadKeySpecifier);
        fields?: SearchTrackerPayloadFieldPolicy;
    };
    SelectFilter?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SelectFilterKeySpecifier | (() => undefined | SelectFilterKeySpecifier);
        fields?: SelectFilterFieldPolicy;
    };
    SeparatorFilter?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SeparatorFilterKeySpecifier | (() => undefined | SeparatorFilterKeySpecifier);
        fields?: SeparatorFilterFieldPolicy;
    };
    SetCategoryMetaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SetCategoryMetaPayloadKeySpecifier | (() => undefined | SetCategoryMetaPayloadKeySpecifier);
        fields?: SetCategoryMetaPayloadFieldPolicy;
    };
    SetCategoryMetasPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | SetCategoryMetasPayloadKeySpecifier
            | (() => undefined | SetCategoryMetasPayloadKeySpecifier);
        fields?: SetCategoryMetasPayloadFieldPolicy;
    };
    SetChapterMetaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SetChapterMetaPayloadKeySpecifier | (() => undefined | SetChapterMetaPayloadKeySpecifier);
        fields?: SetChapterMetaPayloadFieldPolicy;
    };
    SetChapterMetasPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SetChapterMetasPayloadKeySpecifier | (() => undefined | SetChapterMetasPayloadKeySpecifier);
        fields?: SetChapterMetasPayloadFieldPolicy;
    };
    SetGlobalMetaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SetGlobalMetaPayloadKeySpecifier | (() => undefined | SetGlobalMetaPayloadKeySpecifier);
        fields?: SetGlobalMetaPayloadFieldPolicy;
    };
    SetGlobalMetasPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SetGlobalMetasPayloadKeySpecifier | (() => undefined | SetGlobalMetasPayloadKeySpecifier);
        fields?: SetGlobalMetasPayloadFieldPolicy;
    };
    SetMangaMetaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SetMangaMetaPayloadKeySpecifier | (() => undefined | SetMangaMetaPayloadKeySpecifier);
        fields?: SetMangaMetaPayloadFieldPolicy;
    };
    SetMangaMetasPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SetMangaMetasPayloadKeySpecifier | (() => undefined | SetMangaMetasPayloadKeySpecifier);
        fields?: SetMangaMetasPayloadFieldPolicy;
    };
    SetMergeCoverPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SetMergeCoverPayloadKeySpecifier | (() => undefined | SetMergeCoverPayloadKeySpecifier);
        fields?: SetMergeCoverPayloadFieldPolicy;
    };
    SetSettingsPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SetSettingsPayloadKeySpecifier | (() => undefined | SetSettingsPayloadKeySpecifier);
        fields?: SetSettingsPayloadFieldPolicy;
    };
    SetSourceMetaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SetSourceMetaPayloadKeySpecifier | (() => undefined | SetSourceMetaPayloadKeySpecifier);
        fields?: SetSourceMetaPayloadFieldPolicy;
    };
    SetSourceMetasPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SetSourceMetasPayloadKeySpecifier | (() => undefined | SetSourceMetasPayloadKeySpecifier);
        fields?: SetSourceMetasPayloadFieldPolicy;
    };
    Settings?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SettingsKeySpecifier | (() => undefined | SettingsKeySpecifier);
        fields?: SettingsFieldPolicy;
    };
    SettingsDownloadConversion?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | SettingsDownloadConversionKeySpecifier
            | (() => undefined | SettingsDownloadConversionKeySpecifier);
        fields?: SettingsDownloadConversionFieldPolicy;
    };
    SettingsDownloadConversionHeader?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | SettingsDownloadConversionHeaderKeySpecifier
            | (() => undefined | SettingsDownloadConversionHeaderKeySpecifier);
        fields?: SettingsDownloadConversionHeaderFieldPolicy;
    };
    SettingsDownloadConversionHeaderType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | SettingsDownloadConversionHeaderTypeKeySpecifier
            | (() => undefined | SettingsDownloadConversionHeaderTypeKeySpecifier);
        fields?: SettingsDownloadConversionHeaderTypeFieldPolicy;
    };
    SettingsDownloadConversionType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | SettingsDownloadConversionTypeKeySpecifier
            | (() => undefined | SettingsDownloadConversionTypeKeySpecifier);
        fields?: SettingsDownloadConversionTypeFieldPolicy;
    };
    SettingsType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SettingsTypeKeySpecifier | (() => undefined | SettingsTypeKeySpecifier);
        fields?: SettingsTypeFieldPolicy;
    };
    SortFilter?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SortFilterKeySpecifier | (() => undefined | SortFilterKeySpecifier);
        fields?: SortFilterFieldPolicy;
    };
    SortSelection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SortSelectionKeySpecifier | (() => undefined | SortSelectionKeySpecifier);
        fields?: SortSelectionFieldPolicy;
    };
    SourceEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SourceEdgeKeySpecifier | (() => undefined | SourceEdgeKeySpecifier);
        fields?: SourceEdgeFieldPolicy;
    };
    SourceMetaType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SourceMetaTypeKeySpecifier | (() => undefined | SourceMetaTypeKeySpecifier);
        fields?: SourceMetaTypeFieldPolicy;
    };
    SourceNodeList?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SourceNodeListKeySpecifier | (() => undefined | SourceNodeListKeySpecifier);
        fields?: SourceNodeListFieldPolicy;
    };
    SourceType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SourceTypeKeySpecifier | (() => undefined | SourceTypeKeySpecifier);
        fields?: SourceTypeFieldPolicy;
    };
    SplitSeriesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SplitSeriesPayloadKeySpecifier | (() => undefined | SplitSeriesPayloadKeySpecifier);
        fields?: SplitSeriesPayloadFieldPolicy;
    };
    StartDownloaderPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | StartDownloaderPayloadKeySpecifier | (() => undefined | StartDownloaderPayloadKeySpecifier);
        fields?: StartDownloaderPayloadFieldPolicy;
    };
    StartSyncPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | StartSyncPayloadKeySpecifier | (() => undefined | StartSyncPayloadKeySpecifier);
        fields?: StartSyncPayloadFieldPolicy;
    };
    StopDownloaderPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | StopDownloaderPayloadKeySpecifier | (() => undefined | StopDownloaderPayloadKeySpecifier);
        fields?: StopDownloaderPayloadFieldPolicy;
    };
    Subscription?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier);
        fields?: SubscriptionFieldPolicy;
    };
    SwitchPreference?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SwitchPreferenceKeySpecifier | (() => undefined | SwitchPreferenceKeySpecifier);
        fields?: SwitchPreferenceFieldPolicy;
    };
    SyncConflictInfoType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SyncConflictInfoTypeKeySpecifier | (() => undefined | SyncConflictInfoTypeKeySpecifier);
        fields?: SyncConflictInfoTypeFieldPolicy;
    };
    SyncStatus?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | SyncStatusKeySpecifier | (() => undefined | SyncStatusKeySpecifier);
        fields?: SyncStatusFieldPolicy;
    };
    TextFilter?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | TextFilterKeySpecifier | (() => undefined | TextFilterKeySpecifier);
        fields?: TextFilterFieldPolicy;
    };
    TrackProgressPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | TrackProgressPayloadKeySpecifier | (() => undefined | TrackProgressPayloadKeySpecifier);
        fields?: TrackProgressPayloadFieldPolicy;
    };
    TrackRecordEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | TrackRecordEdgeKeySpecifier | (() => undefined | TrackRecordEdgeKeySpecifier);
        fields?: TrackRecordEdgeFieldPolicy;
    };
    TrackRecordNodeList?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | TrackRecordNodeListKeySpecifier | (() => undefined | TrackRecordNodeListKeySpecifier);
        fields?: TrackRecordNodeListFieldPolicy;
    };
    TrackRecordType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | TrackRecordTypeKeySpecifier | (() => undefined | TrackRecordTypeKeySpecifier);
        fields?: TrackRecordTypeFieldPolicy;
    };
    TrackSearchType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | TrackSearchTypeKeySpecifier | (() => undefined | TrackSearchTypeKeySpecifier);
        fields?: TrackSearchTypeFieldPolicy;
    };
    TrackStatusType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | TrackStatusTypeKeySpecifier | (() => undefined | TrackStatusTypeKeySpecifier);
        fields?: TrackStatusTypeFieldPolicy;
    };
    TrackerEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | TrackerEdgeKeySpecifier | (() => undefined | TrackerEdgeKeySpecifier);
        fields?: TrackerEdgeFieldPolicy;
    };
    TrackerNodeList?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | TrackerNodeListKeySpecifier | (() => undefined | TrackerNodeListKeySpecifier);
        fields?: TrackerNodeListFieldPolicy;
    };
    TrackerType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | TrackerTypeKeySpecifier | (() => undefined | TrackerTypeKeySpecifier);
        fields?: TrackerTypeFieldPolicy;
    };
    TriStateFilter?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | TriStateFilterKeySpecifier | (() => undefined | TriStateFilterKeySpecifier);
        fields?: TriStateFilterFieldPolicy;
    };
    UnbindTrackPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | UnbindTrackPayloadKeySpecifier | (() => undefined | UnbindTrackPayloadKeySpecifier);
        fields?: UnbindTrackPayloadFieldPolicy;
    };
    UpdateCategoriesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | UpdateCategoriesPayloadKeySpecifier
            | (() => undefined | UpdateCategoriesPayloadKeySpecifier);
        fields?: UpdateCategoriesPayloadFieldPolicy;
    };
    UpdateCategoryMangaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | UpdateCategoryMangaPayloadKeySpecifier
            | (() => undefined | UpdateCategoryMangaPayloadKeySpecifier);
        fields?: UpdateCategoryMangaPayloadFieldPolicy;
    };
    UpdateCategoryOrderPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | UpdateCategoryOrderPayloadKeySpecifier
            | (() => undefined | UpdateCategoryOrderPayloadKeySpecifier);
        fields?: UpdateCategoryOrderPayloadFieldPolicy;
    };
    UpdateCategoryPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | UpdateCategoryPayloadKeySpecifier | (() => undefined | UpdateCategoryPayloadKeySpecifier);
        fields?: UpdateCategoryPayloadFieldPolicy;
    };
    UpdateChapterPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | UpdateChapterPayloadKeySpecifier | (() => undefined | UpdateChapterPayloadKeySpecifier);
        fields?: UpdateChapterPayloadFieldPolicy;
    };
    UpdateChaptersPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | UpdateChaptersPayloadKeySpecifier | (() => undefined | UpdateChaptersPayloadKeySpecifier);
        fields?: UpdateChaptersPayloadFieldPolicy;
    };
    UpdateExtensionPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | UpdateExtensionPayloadKeySpecifier | (() => undefined | UpdateExtensionPayloadKeySpecifier);
        fields?: UpdateExtensionPayloadFieldPolicy;
    };
    UpdateExtensionsPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | UpdateExtensionsPayloadKeySpecifier
            | (() => undefined | UpdateExtensionsPayloadKeySpecifier);
        fields?: UpdateExtensionsPayloadFieldPolicy;
    };
    UpdateLibraryMangaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | UpdateLibraryMangaPayloadKeySpecifier
            | (() => undefined | UpdateLibraryMangaPayloadKeySpecifier);
        fields?: UpdateLibraryMangaPayloadFieldPolicy;
    };
    UpdateLibraryPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | UpdateLibraryPayloadKeySpecifier | (() => undefined | UpdateLibraryPayloadKeySpecifier);
        fields?: UpdateLibraryPayloadFieldPolicy;
    };
    UpdateMangaCategoriesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | UpdateMangaCategoriesPayloadKeySpecifier
            | (() => undefined | UpdateMangaCategoriesPayloadKeySpecifier);
        fields?: UpdateMangaCategoriesPayloadFieldPolicy;
    };
    UpdateMangaPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | UpdateMangaPayloadKeySpecifier | (() => undefined | UpdateMangaPayloadKeySpecifier);
        fields?: UpdateMangaPayloadFieldPolicy;
    };
    UpdateMangasCategoriesPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | UpdateMangasCategoriesPayloadKeySpecifier
            | (() => undefined | UpdateMangasCategoriesPayloadKeySpecifier);
        fields?: UpdateMangasCategoriesPayloadFieldPolicy;
    };
    UpdateMangasPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | UpdateMangasPayloadKeySpecifier | (() => undefined | UpdateMangasPayloadKeySpecifier);
        fields?: UpdateMangasPayloadFieldPolicy;
    };
    UpdateSourcePreferencePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | UpdateSourcePreferencePayloadKeySpecifier
            | (() => undefined | UpdateSourcePreferencePayloadKeySpecifier);
        fields?: UpdateSourcePreferencePayloadFieldPolicy;
    };
    UpdateStatus?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | UpdateStatusKeySpecifier | (() => undefined | UpdateStatusKeySpecifier);
        fields?: UpdateStatusFieldPolicy;
    };
    UpdateStatusCategoryType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?:
            | false
            | UpdateStatusCategoryTypeKeySpecifier
            | (() => undefined | UpdateStatusCategoryTypeKeySpecifier);
        fields?: UpdateStatusCategoryTypeFieldPolicy;
    };
    UpdateStatusType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | UpdateStatusTypeKeySpecifier | (() => undefined | UpdateStatusTypeKeySpecifier);
        fields?: UpdateStatusTypeFieldPolicy;
    };
    UpdateStopPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | UpdateStopPayloadKeySpecifier | (() => undefined | UpdateStopPayloadKeySpecifier);
        fields?: UpdateStopPayloadFieldPolicy;
    };
    UpdateTrackPayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | UpdateTrackPayloadKeySpecifier | (() => undefined | UpdateTrackPayloadKeySpecifier);
        fields?: UpdateTrackPayloadFieldPolicy;
    };
    UpdaterJobsInfoType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | UpdaterJobsInfoTypeKeySpecifier | (() => undefined | UpdaterJobsInfoTypeKeySpecifier);
        fields?: UpdaterJobsInfoTypeFieldPolicy;
    };
    UpdaterUpdates?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | UpdaterUpdatesKeySpecifier | (() => undefined | UpdaterUpdatesKeySpecifier);
        fields?: UpdaterUpdatesFieldPolicy;
    };
    ValidateBackupResult?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ValidateBackupResultKeySpecifier | (() => undefined | ValidateBackupResultKeySpecifier);
        fields?: ValidateBackupResultFieldPolicy;
    };
    ValidateBackupSource?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ValidateBackupSourceKeySpecifier | (() => undefined | ValidateBackupSourceKeySpecifier);
        fields?: ValidateBackupSourceFieldPolicy;
    };
    ValidateBackupTracker?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | ValidateBackupTrackerKeySpecifier | (() => undefined | ValidateBackupTrackerKeySpecifier);
        fields?: ValidateBackupTrackerFieldPolicy;
    };
    WebUIUpdateCheck?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | WebUIUpdateCheckKeySpecifier | (() => undefined | WebUIUpdateCheckKeySpecifier);
        fields?: WebUIUpdateCheckFieldPolicy;
    };
    WebUIUpdateInfo?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | WebUIUpdateInfoKeySpecifier | (() => undefined | WebUIUpdateInfoKeySpecifier);
        fields?: WebUIUpdateInfoFieldPolicy;
    };
    WebUIUpdatePayload?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | WebUIUpdatePayloadKeySpecifier | (() => undefined | WebUIUpdatePayloadKeySpecifier);
        fields?: WebUIUpdatePayloadFieldPolicy;
    };
    WebUIUpdateStatus?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
        keyFields?: false | WebUIUpdateStatusKeySpecifier | (() => undefined | WebUIUpdateStatusKeySpecifier);
        fields?: WebUIUpdateStatusFieldPolicy;
    };
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;
