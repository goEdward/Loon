let result = {};
try {
  const path = $request.url.split("?")[0];
  const body = JSON.parse($response.body);
  if (path.endsWith("/splash_show") &&
      Object.prototype.hasOwnProperty.call(body, "preload_ad_info")) {
    for (const key of ["ad_info", "preload_ad_info", "backup_ad_info"]) {
      if (Object.prototype.hasOwnProperty.call(body, key)) body[key] = null;
    }
    for (const key of ["preload_ad_id", "backup_ad_id", "sdk_info", "ad_bid_info", "postback"]) {
      if (typeof body[key] === "string") body[key] = "";
    }
    result = { body: JSON.stringify(body) };
  } else if (path.endsWith("/splash_bid") &&
             typeof body.sdk_win === "number") {
    body.sdk_win = 0;
    body.sdk_id = "";
    body.sdk_ad_info = null;
    body.backup_sdk_id = "";
    body.backup_ad_info = null;
    result = { body: JSON.stringify(body) };
  } else if (path.endsWith("/splash_preload") && Array.isArray(body.ads)) {
    body.ads = [];
    if (Array.isArray(body.preload_ids)) body.preload_ids = [];
    if (Array.isArray(body.preload_uniq_ids)) body.preload_uniq_ids = [];
    result = { body: JSON.stringify(body) };
  }
} catch (_) {
  result = {};
}
$done(result);
