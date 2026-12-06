"""Explicit download of pinned public, non-gated model weights; no remote code."""
from huggingface_hub import snapshot_download
from local_gateway import MODEL_ID, REVISION

if __name__ == "__main__":
    snapshot_download(repo_id=MODEL_ID, revision=REVISION, token=False,
        allow_patterns=["*.safetensors", "*.safetensors.index.json", "config.json",
                        "generation_config.json", "tokenizer.json", "tokenizer_config.json",
                        "vocab.json", "merges.txt", "added_tokens.json",
                        "special_tokens_map.json", "chat_template.jinja", "LICENSE"])
    print("Pinned model snapshot prepared")
