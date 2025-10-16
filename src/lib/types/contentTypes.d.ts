import type { Schema, Attribute } from "@strapi/strapi";

export interface AdminPermission extends Schema.CollectionType {
  collectionName: "admin_permissions";
  info: {
    name: "Permission";
    description: "";
    singularName: "permission";
    pluralName: "permissions";
    displayName: "Permission";
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    actionParameters: Attribute.JSON & Attribute.DefaultTo<{}>;
    subject: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    properties: Attribute.JSON & Attribute.DefaultTo<{}>;
    conditions: Attribute.JSON & Attribute.DefaultTo<[]>;
    role: Attribute.Relation<"admin::permission", "manyToOne", "admin::role">;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "admin::permission",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "admin::permission",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface AdminUser extends Schema.CollectionType {
  collectionName: "admin_users";
  info: {
    name: "User";
    description: "";
    singularName: "user";
    pluralName: "users";
    displayName: "User";
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    firstname: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    lastname: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    username: Attribute.String;
    email: Attribute.Email &
      Attribute.Required &
      Attribute.Private &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    password: Attribute.Password &
      Attribute.Private &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    resetPasswordToken: Attribute.String & Attribute.Private;
    registrationToken: Attribute.String & Attribute.Private;
    isActive: Attribute.Boolean &
      Attribute.Private &
      Attribute.DefaultTo<false>;
    roles: Attribute.Relation<"admin::user", "manyToMany", "admin::role"> &
      Attribute.Private;
    blocked: Attribute.Boolean & Attribute.Private & Attribute.DefaultTo<false>;
    preferedLanguage: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<"admin::user", "oneToOne", "admin::user"> &
      Attribute.Private;
    updatedBy: Attribute.Relation<"admin::user", "oneToOne", "admin::user"> &
      Attribute.Private;
  };
}

export interface AdminRole extends Schema.CollectionType {
  collectionName: "admin_roles";
  info: {
    name: "Role";
    description: "";
    singularName: "role";
    pluralName: "roles";
    displayName: "Role";
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    code: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    description: Attribute.String;
    users: Attribute.Relation<"admin::role", "manyToMany", "admin::user">;
    permissions: Attribute.Relation<
      "admin::role",
      "oneToMany",
      "admin::permission"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<"admin::role", "oneToOne", "admin::user"> &
      Attribute.Private;
    updatedBy: Attribute.Relation<"admin::role", "oneToOne", "admin::user"> &
      Attribute.Private;
  };
}

export interface AdminApiToken extends Schema.CollectionType {
  collectionName: "strapi_api_tokens";
  info: {
    name: "Api Token";
    singularName: "api-token";
    pluralName: "api-tokens";
    displayName: "Api Token";
    description: "";
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    description: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Attribute.DefaultTo<"">;
    type: Attribute.Enumeration<["read-only", "full-access", "custom"]> &
      Attribute.Required &
      Attribute.DefaultTo<"read-only">;
    accessKey: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    lastUsedAt: Attribute.DateTime;
    permissions: Attribute.Relation<
      "admin::api-token",
      "oneToMany",
      "admin::api-token-permission"
    >;
    expiresAt: Attribute.DateTime;
    lifespan: Attribute.BigInteger;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "admin::api-token",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "admin::api-token",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface AdminApiTokenPermission extends Schema.CollectionType {
  collectionName: "strapi_api_token_permissions";
  info: {
    name: "API Token Permission";
    description: "";
    singularName: "api-token-permission";
    pluralName: "api-token-permissions";
    displayName: "API Token Permission";
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    token: Attribute.Relation<
      "admin::api-token-permission",
      "manyToOne",
      "admin::api-token"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "admin::api-token-permission",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "admin::api-token-permission",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface AdminTransferToken extends Schema.CollectionType {
  collectionName: "strapi_transfer_tokens";
  info: {
    name: "Transfer Token";
    singularName: "transfer-token";
    pluralName: "transfer-tokens";
    displayName: "Transfer Token";
    description: "";
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    description: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Attribute.DefaultTo<"">;
    accessKey: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    lastUsedAt: Attribute.DateTime;
    permissions: Attribute.Relation<
      "admin::transfer-token",
      "oneToMany",
      "admin::transfer-token-permission"
    >;
    expiresAt: Attribute.DateTime;
    lifespan: Attribute.BigInteger;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "admin::transfer-token",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "admin::transfer-token",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface AdminTransferTokenPermission extends Schema.CollectionType {
  collectionName: "strapi_transfer_token_permissions";
  info: {
    name: "Transfer Token Permission";
    description: "";
    singularName: "transfer-token-permission";
    pluralName: "transfer-token-permissions";
    displayName: "Transfer Token Permission";
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    token: Attribute.Relation<
      "admin::transfer-token-permission",
      "manyToOne",
      "admin::transfer-token"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "admin::transfer-token-permission",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "admin::transfer-token-permission",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface PluginUploadFile extends Schema.CollectionType {
  collectionName: "files";
  info: {
    singularName: "file";
    pluralName: "files";
    displayName: "File";
    description: "";
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String & Attribute.Required;
    alternativeText: Attribute.String;
    caption: Attribute.String;
    width: Attribute.Integer;
    height: Attribute.Integer;
    formats: Attribute.JSON;
    hash: Attribute.String & Attribute.Required;
    ext: Attribute.String;
    mime: Attribute.String & Attribute.Required;
    size: Attribute.Decimal & Attribute.Required;
    url: Attribute.String & Attribute.Required;
    previewUrl: Attribute.String;
    provider: Attribute.String & Attribute.Required;
    provider_metadata: Attribute.JSON;
    related: Attribute.Relation<"plugin::upload.file", "morphToMany">;
    folder: Attribute.Relation<
      "plugin::upload.file",
      "manyToOne",
      "plugin::upload.folder"
    > &
      Attribute.Private;
    folderPath: Attribute.String &
      Attribute.Required &
      Attribute.Private &
      Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "plugin::upload.file",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "plugin::upload.file",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface PluginUploadFolder extends Schema.CollectionType {
  collectionName: "upload_folders";
  info: {
    singularName: "folder";
    pluralName: "folders";
    displayName: "Folder";
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    pathId: Attribute.Integer & Attribute.Required & Attribute.Unique;
    parent: Attribute.Relation<
      "plugin::upload.folder",
      "manyToOne",
      "plugin::upload.folder"
    >;
    children: Attribute.Relation<
      "plugin::upload.folder",
      "oneToMany",
      "plugin::upload.folder"
    >;
    files: Attribute.Relation<
      "plugin::upload.folder",
      "oneToMany",
      "plugin::upload.file"
    >;
    path: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "plugin::upload.folder",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "plugin::upload.folder",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface PluginContentReleasesRelease extends Schema.CollectionType {
  collectionName: "strapi_releases";
  info: {
    singularName: "release";
    pluralName: "releases";
    displayName: "Release";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String & Attribute.Required;
    releasedAt: Attribute.DateTime;
    actions: Attribute.Relation<
      "plugin::content-releases.release",
      "oneToMany",
      "plugin::content-releases.release-action"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "plugin::content-releases.release",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "plugin::content-releases.release",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface PluginContentReleasesReleaseAction
  extends Schema.CollectionType {
  collectionName: "strapi_release_actions";
  info: {
    singularName: "release-action";
    pluralName: "release-actions";
    displayName: "Release Action";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    type: Attribute.Enumeration<["publish", "unpublish"]> & Attribute.Required;
    entry: Attribute.Relation<
      "plugin::content-releases.release-action",
      "morphToOne"
    >;
    contentType: Attribute.String & Attribute.Required;
    locale: Attribute.String;
    release: Attribute.Relation<
      "plugin::content-releases.release-action",
      "manyToOne",
      "plugin::content-releases.release"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "plugin::content-releases.release-action",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "plugin::content-releases.release-action",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface PluginI18NLocale extends Schema.CollectionType {
  collectionName: "i18n_locale";
  info: {
    singularName: "locale";
    pluralName: "locales";
    collectionName: "locales";
    displayName: "Locale";
    description: "";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String &
      Attribute.SetMinMax<
        {
          min: 1;
          max: 50;
        },
        number
      >;
    code: Attribute.String & Attribute.Unique;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "plugin::i18n.locale",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "plugin::i18n.locale",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface PluginUsersPermissionsPermission
  extends Schema.CollectionType {
  collectionName: "up_permissions";
  info: {
    name: "permission";
    description: "";
    singularName: "permission";
    pluralName: "permissions";
    displayName: "Permission";
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String & Attribute.Required;
    role: Attribute.Relation<
      "plugin::users-permissions.permission",
      "manyToOne",
      "plugin::users-permissions.role"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "plugin::users-permissions.permission",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "plugin::users-permissions.permission",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface PluginUsersPermissionsRole extends Schema.CollectionType {
  collectionName: "up_roles";
  info: {
    name: "role";
    description: "";
    singularName: "role";
    pluralName: "roles";
    displayName: "Role";
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
    description: Attribute.String;
    type: Attribute.String & Attribute.Unique;
    permissions: Attribute.Relation<
      "plugin::users-permissions.role",
      "oneToMany",
      "plugin::users-permissions.permission"
    >;
    users: Attribute.Relation<
      "plugin::users-permissions.role",
      "oneToMany",
      "plugin::users-permissions.user"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "plugin::users-permissions.role",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "plugin::users-permissions.role",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface PluginUsersPermissionsUser extends Schema.CollectionType {
  collectionName: "up_users";
  info: {
    name: "user";
    description: "";
    singularName: "user";
    pluralName: "users";
    displayName: "User";
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    username: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
    email: Attribute.Email &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    provider: Attribute.String;
    password: Attribute.Password &
      Attribute.Private &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    resetPasswordToken: Attribute.String & Attribute.Private;
    confirmationToken: Attribute.String & Attribute.Private;
    confirmed: Attribute.Boolean & Attribute.DefaultTo<false>;
    blocked: Attribute.Boolean & Attribute.DefaultTo<false>;
    role: Attribute.Relation<
      "plugin::users-permissions.user",
      "manyToOne",
      "plugin::users-permissions.role"
    >;
    team_memberships: Attribute.Relation<
      "plugin::users-permissions.user",
      "oneToMany",
      "api::team-membership.team-membership"
    >;
    subscription: Attribute.Relation<
      "plugin::users-permissions.user",
      "oneToOne",
      "api::subscription.subscription"
    >;
    enrolments: Attribute.Relation<
      "plugin::users-permissions.user",
      "oneToMany",
      "api::enrolment.enrolment"
    >;
    certificates: Attribute.Relation<
      "plugin::users-permissions.user",
      "oneToMany",
      "api::certificate.certificate"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "plugin::users-permissions.user",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "plugin::users-permissions.user",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiCertificateCertificate extends Schema.CollectionType {
  collectionName: "certificates";
  info: {
    singularName: "certificate";
    pluralName: "certificates";
    displayName: "Certificate";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    slug: Attribute.String;
    course: Attribute.Relation<
      "api::certificate.certificate",
      "manyToOne",
      "api::course.course"
    >;
    issued_at: Attribute.DateTime;
    user: Attribute.Relation<
      "api::certificate.certificate",
      "manyToOne",
      "plugin::users-permissions.user"
    >;
    verification_url: Attribute.String;
    issuer: Attribute.Relation<
      "api::certificate.certificate",
      "oneToOne",
      "api::issuer.issuer"
    >;
    file: Attribute.Media;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::certificate.certificate",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::certificate.certificate",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiCourseCourse extends Schema.CollectionType {
  collectionName: "courses";
  info: {
    singularName: "course";
    pluralName: "courses";
    displayName: "Course";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    name: Attribute.String;
    product: Attribute.Relation<
      "api::course.course",
      "oneToOne",
      "api::product.product"
    >;
    description: Attribute.Text;
    duration: Attribute.Float;
    start_date: Attribute.DateTime;
    expiry_date: Attribute.DateTime;
    status: Attribute.Enumeration<
      ["draft", "pending verification", "published"]
    >;
    learning_objectives: Attribute.Relation<
      "api::course.course",
      "oneToMany",
      "api::learning-objective.learning-objective"
    >;
    prerequisites: Attribute.Relation<
      "api::course.course",
      "oneToMany",
      "api::prerequisite.prerequisite"
    >;
    welcome_message: Attribute.RichText &
      Attribute.CustomField<
        "plugin::ckeditor.CKEditor",
        {
          output: "HTML";
          preset: "standard";
        }
      >;
    congratulatory_message: Attribute.RichText &
      Attribute.CustomField<
        "plugin::ckeditor.CKEditor",
        {
          output: "HTML";
          preset: "standard";
        }
      >;
    modules: Attribute.Relation<
      "api::course.course",
      "oneToMany",
      "api::module.module"
    >;
    enrolments: Attribute.Relation<
      "api::course.course",
      "oneToMany",
      "api::enrolment.enrolment"
    >;
    certificates: Attribute.Relation<
      "api::course.course",
      "oneToMany",
      "api::certificate.certificate"
    >;
    issuers: Attribute.Relation<
      "api::course.course",
      "oneToMany",
      "api::issuer.issuer"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::course.course",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::course.course",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiEnrolmentEnrolment extends Schema.CollectionType {
  collectionName: "enrolments";
  info: {
    singularName: "enrolment";
    pluralName: "enrolments";
    displayName: "Enrolment";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    user: Attribute.Relation<
      "api::enrolment.enrolment",
      "manyToOne",
      "plugin::users-permissions.user"
    >;
    course: Attribute.Relation<
      "api::enrolment.enrolment",
      "manyToOne",
      "api::course.course"
    >;
    payment_status: Attribute.Enumeration<
      [
        "pending",
        "paid",
        "failed",
        "canceled",
        "refunded",
        "free",
        "processing"
      ]
    > &
      Attribute.DefaultTo<"processing">;
    completion_status: Attribute.Enumeration<
      [
        "completed",
        "incomplete",
        "in progress",
        "cancelled",
        "withdrawn",
        "expired",
        "suspended",
        "pending approval",
        "failed",
        "pending payment"
      ]
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::enrolment.enrolment",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::enrolment.enrolment",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiIssuerIssuer extends Schema.CollectionType {
  collectionName: "issuers";
  info: {
    singularName: "issuer";
    pluralName: "issuers";
    displayName: "Issuer";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    name: Attribute.String;
    website_url: Attribute.String;
    logo: Attribute.Media;
    description: Attribute.Text;
    status: Attribute.Enumeration<
      ["verified", "pending verification", "rejected", "unverified"]
    > &
      Attribute.DefaultTo<"pending verification">;
    certification_courses: Attribute.Relation<
      "api::issuer.issuer",
      "oneToMany",
      "api::course.course"
    >;
    signatories: Attribute.Relation<
      "api::issuer.issuer",
      "oneToMany",
      "api::signatory.signatory"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::issuer.issuer",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::issuer.issuer",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiLearningObjectiveLearningObjective
  extends Schema.CollectionType {
  collectionName: "learning_objectives";
  info: {
    singularName: "learning-objective";
    pluralName: "learning-objectives";
    displayName: "Learning Objective";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    objective: Attribute.Text;
    course: Attribute.Relation<
      "api::learning-objective.learning-objective",
      "manyToOne",
      "api::course.course"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::learning-objective.learning-objective",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::learning-objective.learning-objective",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiLectureLecture extends Schema.CollectionType {
  collectionName: "lectures";
  info: {
    singularName: "lecture";
    pluralName: "lectures";
    displayName: "Lecture";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    article: Attribute.RichText &
      Attribute.CustomField<
        "plugin::ckeditor.CKEditor",
        {
          output: "HTML";
          preset: "standard";
        }
      >;
    content_type: Attribute.Enumeration<["video", "article"]>;
    video: Attribute.Media;
    material: Attribute.Relation<
      "api::lecture.lecture",
      "oneToOne",
      "api::material.material"
    >;
    resources: Attribute.Relation<
      "api::lecture.lecture",
      "oneToMany",
      "api::resource.resource"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::lecture.lecture",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::lecture.lecture",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiMaterialMaterial extends Schema.CollectionType {
  collectionName: "materials";
  info: {
    singularName: "material";
    pluralName: "materials";
    displayName: "Material";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    title: Attribute.String;
    type: Attribute.Enumeration<["quiz", "lecture"]>;
    topic: Attribute.Relation<
      "api::material.material",
      "manyToOne",
      "api::topic.topic"
    >;
    quiz: Attribute.Relation<
      "api::material.material",
      "oneToOne",
      "api::quiz.quiz"
    >;
    lecture: Attribute.Relation<
      "api::material.material",
      "oneToOne",
      "api::lecture.lecture"
    >;
    description: Attribute.RichText &
      Attribute.CustomField<
        "plugin::ckeditor.CKEditor",
        {
          output: "HTML";
          preset: "standard";
        }
      >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::material.material",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::material.material",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiModuleModule extends Schema.CollectionType {
  collectionName: "modules";
  info: {
    singularName: "module";
    pluralName: "modules";
    displayName: "Module";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    title: Attribute.String;
    sequence_number: Attribute.Integer;
    learning_objective: Attribute.Text;
    course: Attribute.Relation<
      "api::module.module",
      "manyToOne",
      "api::course.course"
    >;
    topics: Attribute.Relation<
      "api::module.module",
      "oneToMany",
      "api::topic.topic"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::module.module",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::module.module",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiOptionOption extends Schema.CollectionType {
  collectionName: "options";
  info: {
    singularName: "option";
    pluralName: "options";
    displayName: "Option";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    option_text: Attribute.Text;
    is_correct: Attribute.Boolean & Attribute.DefaultTo<false>;
    explanation: Attribute.Text;
    possible_score: Attribute.Float;
    question: Attribute.Relation<
      "api::option.option",
      "manyToOne",
      "api::question.question"
    >;
    option_match: Attribute.Relation<
      "api::option.option",
      "oneToOne",
      "api::option.option"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::option.option",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::option.option",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiOrgOrg extends Schema.CollectionType {
  collectionName: "orgs";
  info: {
    singularName: "org";
    pluralName: "orgs";
    displayName: "Organisation";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    name: Attribute.String;
    email: Attribute.Email;
    description: Attribute.Text;
    logo_field: Attribute.String;
    logo_url: Attribute.String;
    slug: Attribute.String;
    teams: Attribute.Relation<"api::org.org", "oneToMany", "api::team.team">;
    organisation_memberships: Attribute.Relation<
      "api::org.org",
      "oneToMany",
      "api::organisation-membership.organisation-membership"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<"api::org.org", "oneToOne", "admin::user"> &
      Attribute.Private;
    updatedBy: Attribute.Relation<"api::org.org", "oneToOne", "admin::user"> &
      Attribute.Private;
  };
}

export interface ApiOrganisationMembershipOrganisationMembership
  extends Schema.CollectionType {
  collectionName: "organisation_memberships";
  info: {
    singularName: "organisation-membership";
    pluralName: "organisation-memberships";
    displayName: "Organisation Membership";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    organisation: Attribute.Relation<
      "api::organisation-membership.organisation-membership",
      "manyToOne",
      "api::org.org"
    >;
    user: Attribute.Relation<
      "api::organisation-membership.organisation-membership",
      "oneToOne",
      "plugin::users-permissions.user"
    >;
    user_group: Attribute.Relation<
      "api::organisation-membership.organisation-membership",
      "oneToOne",
      "api::user-group.user-group"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::organisation-membership.organisation-membership",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::organisation-membership.organisation-membership",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiPaymentPlanPaymentPlan extends Schema.CollectionType {
  collectionName: "payment_plans";
  info: {
    singularName: "payment-plan";
    pluralName: "payment-plans";
    displayName: "Payment Plan";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    name: Attribute.String & Attribute.Required & Attribute.Unique;
    description: Attribute.Text;
    organisations_limit: Attribute.Integer;
    team_members_limit: Attribute.Integer;
    certifications_limit: Attribute.Integer;
    programs_limit: Attribute.Integer;
    base_currency: Attribute.Enumeration<["UGX", "USD"]>;
    subscription: Attribute.Relation<
      "api::payment-plan.payment-plan",
      "oneToOne",
      "api::subscription.subscription"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::payment-plan.payment-plan",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::payment-plan.payment-plan",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiPrerequisitePrerequisite extends Schema.CollectionType {
  collectionName: "prerequisites";
  info: {
    singularName: "prerequisite";
    pluralName: "prerequisites";
    displayName: "Prerequisite";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    course: Attribute.Relation<
      "api::prerequisite.prerequisite",
      "manyToOne",
      "api::course.course"
    >;
    prerequisite: Attribute.Text;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::prerequisite.prerequisite",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::prerequisite.prerequisite",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiPrivilegePrivilege extends Schema.CollectionType {
  collectionName: "privileges";
  info: {
    singularName: "privilege";
    pluralName: "privileges";
    displayName: "Privilege";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    name: Attribute.String;
    description: Attribute.Text;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::privilege.privilege",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::privilege.privilege",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiProductProduct extends Schema.CollectionType {
  collectionName: "products";
  info: {
    singularName: "product";
    pluralName: "products";
    displayName: "Product";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    name: Attribute.String & Attribute.Required;
    type: Attribute.Relation<
      "api::product.product",
      "manyToOne",
      "api::product-type.product-type"
    >;
    images: Attribute.Media & Attribute.Required;
    resource: Attribute.Media & Attribute.Required;
    description: Attribute.Text;
    currency: Attribute.Enumeration<["USD", "UGX"]>;
    price: Attribute.Float;
    status: Attribute.Enumeration<
      [
        "pending review",
        "active",
        "coming soon",
        "pre-order",
        "waitlist",
        "hidden"
      ]
    >;
    course: Attribute.Relation<
      "api::product.product",
      "oneToOne",
      "api::course.course"
    >;
    slug: Attribute.String & Attribute.Unique;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::product.product",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::product.product",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiProductTypeProductType extends Schema.CollectionType {
  collectionName: "product_types";
  info: {
    singularName: "product-type";
    pluralName: "product-types";
    displayName: "Product Type";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    name: Attribute.String;
    products: Attribute.Relation<
      "api::product-type.product-type",
      "oneToMany",
      "api::product.product"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::product-type.product-type",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::product-type.product-type",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiQuestionQuestion extends Schema.CollectionType {
  collectionName: "questions";
  info: {
    singularName: "question";
    pluralName: "questions";
    displayName: "Question";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    question_text: Attribute.Text;
    possible_points: Attribute.Float;
    slug: Attribute.String;
    quiz: Attribute.Relation<
      "api::question.question",
      "manyToOne",
      "api::quiz.quiz"
    >;
    question_type: Attribute.Enumeration<
      ["multiple_choice_question", "essay", "boolean", "matching"]
    >;
    options: Attribute.Relation<
      "api::question.question",
      "oneToMany",
      "api::option.option"
    >;
    correct_comments: Attribute.Text;
    incorrect_comments: Attribute.Text;
    neutral_comments: Attribute.Text;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::question.question",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::question.question",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiQuizQuiz extends Schema.CollectionType {
  collectionName: "quizzes";
  info: {
    singularName: "quiz";
    pluralName: "quizzes";
    displayName: "Quiz";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    title: Attribute.String;
    material: Attribute.Relation<
      "api::quiz.quiz",
      "oneToOne",
      "api::material.material"
    >;
    questions: Attribute.Relation<
      "api::quiz.quiz",
      "oneToMany",
      "api::question.question"
    >;
    duration: Attribute.Float;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<"api::quiz.quiz", "oneToOne", "admin::user"> &
      Attribute.Private;
    updatedBy: Attribute.Relation<"api::quiz.quiz", "oneToOne", "admin::user"> &
      Attribute.Private;
  };
}

export interface ApiResourceResource extends Schema.CollectionType {
  collectionName: "resources";
  info: {
    singularName: "resource";
    pluralName: "resources";
    displayName: "Resource";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    resource_title: Attribute.String;
    resource_file: Attribute.Media;
    resource_url: Attribute.String;
    resource_type: Attribute.Enumeration<["external", "downloadable", "code"]>;
    lecture: Attribute.Relation<
      "api::resource.resource",
      "manyToOne",
      "api::lecture.lecture"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::resource.resource",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::resource.resource",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiSignatorySignatory extends Schema.CollectionType {
  collectionName: "signatories";
  info: {
    singularName: "signatory";
    pluralName: "signatories";
    displayName: "Signatory";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    issuer: Attribute.Relation<
      "api::signatory.signatory",
      "manyToOne",
      "api::issuer.issuer"
    >;
    name: Attribute.String;
    is_current: Attribute.Boolean;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::signatory.signatory",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::signatory.signatory",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiSubscriptionSubscription extends Schema.CollectionType {
  collectionName: "subscriptions";
  info: {
    singularName: "subscription";
    pluralName: "subscriptions";
    displayName: "Subscription";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    user: Attribute.Relation<
      "api::subscription.subscription",
      "oneToOne",
      "plugin::users-permissions.user"
    >;
    payment_plan: Attribute.Relation<
      "api::subscription.subscription",
      "oneToOne",
      "api::payment-plan.payment-plan"
    >;
    expiration_time: Attribute.DateTime;
    subscription_time: Attribute.DateTime;
    status: Attribute.Enumeration<["active", "cancelled", "paused", "expired"]>;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::subscription.subscription",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::subscription.subscription",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiTeamTeam extends Schema.CollectionType {
  collectionName: "teams";
  info: {
    singularName: "team";
    pluralName: "teams";
    displayName: "Team";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    name: Attribute.String;
    description: Attribute.Text;
    slug: Attribute.String;
    organisation: Attribute.Relation<
      "api::team.team",
      "manyToOne",
      "api::org.org"
    >;
    team_memberships: Attribute.Relation<
      "api::team.team",
      "oneToMany",
      "api::team-membership.team-membership"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<"api::team.team", "oneToOne", "admin::user"> &
      Attribute.Private;
    updatedBy: Attribute.Relation<"api::team.team", "oneToOne", "admin::user"> &
      Attribute.Private;
  };
}

export interface ApiTeamMembershipTeamMembership extends Schema.CollectionType {
  collectionName: "team_memberships";
  info: {
    singularName: "team-membership";
    pluralName: "team-memberships";
    displayName: "Team Memberships";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    team: Attribute.Relation<
      "api::team-membership.team-membership",
      "manyToOne",
      "api::team.team"
    >;
    user_group: Attribute.Relation<
      "api::team-membership.team-membership",
      "oneToOne",
      "api::user-group.user-group"
    >;
    user: Attribute.Relation<
      "api::team-membership.team-membership",
      "manyToOne",
      "plugin::users-permissions.user"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::team-membership.team-membership",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::team-membership.team-membership",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiTopicTopic extends Schema.CollectionType {
  collectionName: "topics";
  info: {
    singularName: "topic";
    pluralName: "topics";
    displayName: "Topic";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    module: Attribute.Relation<
      "api::topic.topic",
      "manyToOne",
      "api::module.module"
    >;
    title: Attribute.String;
    description: Attribute.Text;
    sequence_number: Attribute.Integer;
    materials: Attribute.Relation<
      "api::topic.topic",
      "oneToMany",
      "api::material.material"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::topic.topic",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::topic.topic",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiUserGroupUserGroup extends Schema.CollectionType {
  collectionName: "user_groups";
  info: {
    singularName: "user-group";
    pluralName: "user-groups";
    displayName: "User Groups";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    label: Attribute.String;
    access_level: Attribute.Enumeration<["system", "organisation", "team"]>;
    privileges: Attribute.Relation<
      "api::user-group.user-group",
      "oneToMany",
      "api::privilege.privilege"
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::user-group.user-group",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::user-group.user-group",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

export interface ApiUserMaterialProgressUserMaterialProgress
  extends Schema.CollectionType {
  collectionName: "user_material_progresses";
  info: {
    singularName: "user-material-progress";
    pluralName: "user-material-progresses";
    displayName: "User Material Progress";
    description: "";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    user: Attribute.Relation<
      "api::user-material-progress.user-material-progress",
      "oneToOne",
      "plugin::users-permissions.user"
    >;
    material: Attribute.Relation<
      "api::user-material-progress.user-material-progress",
      "oneToOne",
      "api::material.material"
    >;
    progress: Attribute.Float;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      "api::user-material-progress.user-material-progress",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      "api::user-material-progress.user-material-progress",
      "oneToOne",
      "admin::user"
    > &
      Attribute.Private;
  };
}

declare module "@strapi/types" {
  export module Shared {
    export interface ContentTypes {
      "admin::permission": AdminPermission;
      "admin::user": AdminUser;
      "admin::role": AdminRole;
      "admin::api-token": AdminApiToken;
      "admin::api-token-permission": AdminApiTokenPermission;
      "admin::transfer-token": AdminTransferToken;
      "admin::transfer-token-permission": AdminTransferTokenPermission;
      "plugin::upload.file": PluginUploadFile;
      "plugin::upload.folder": PluginUploadFolder;
      "plugin::content-releases.release": PluginContentReleasesRelease;
      "plugin::content-releases.release-action": PluginContentReleasesReleaseAction;
      "plugin::i18n.locale": PluginI18NLocale;
      "plugin::users-permissions.permission": PluginUsersPermissionsPermission;
      "plugin::users-permissions.role": PluginUsersPermissionsRole;
      "plugin::users-permissions.user": PluginUsersPermissionsUser;
      "api::certificate.certificate": ApiCertificateCertificate;
      "api::course.course": ApiCourseCourse;
      "api::enrolment.enrolment": ApiEnrolmentEnrolment;
      "api::issuer.issuer": ApiIssuerIssuer;
      "api::learning-objective.learning-objective": ApiLearningObjectiveLearningObjective;
      "api::lecture.lecture": ApiLectureLecture;
      "api::material.material": ApiMaterialMaterial;
      "api::module.module": ApiModuleModule;
      "api::option.option": ApiOptionOption;
      "api::org.org": ApiOrgOrg;
      "api::organisation-membership.organisation-membership": ApiOrganisationMembershipOrganisationMembership;
      "api::payment-plan.payment-plan": ApiPaymentPlanPaymentPlan;
      "api::prerequisite.prerequisite": ApiPrerequisitePrerequisite;
      "api::privilege.privilege": ApiPrivilegePrivilege;
      "api::product.product": ApiProductProduct;
      "api::product-type.product-type": ApiProductTypeProductType;
      "api::question.question": ApiQuestionQuestion;
      "api::quiz.quiz": ApiQuizQuiz;
      "api::resource.resource": ApiResourceResource;
      "api::signatory.signatory": ApiSignatorySignatory;
      "api::subscription.subscription": ApiSubscriptionSubscription;
      "api::team.team": ApiTeamTeam;
      "api::team-membership.team-membership": ApiTeamMembershipTeamMembership;
      "api::topic.topic": ApiTopicTopic;
      "api::user-group.user-group": ApiUserGroupUserGroup;
      "api::user-material-progress.user-material-progress": ApiUserMaterialProgressUserMaterialProgress;
    }
  }
}
