import json
import urllib.parse


def lambda_handler(event, context):
    for record in event.get("Records", []):
        bucket = record["s3"]["bucket"]["name"]
        object_key = urllib.parse.unquote_plus(
            record["s3"]["object"]["key"]
        )
        size = record["s3"]["object"].get("size", 0)

        print(json.dumps({
            "event": "ACADEMY_RESOURCE_UPLOADED",
            "bucket": bucket,
            "file": object_key,
            "size_bytes": size
        }))

    return {
        "statusCode": 200,
        "body": json.dumps("Resource upload processed successfully")
    }
