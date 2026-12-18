from .language_config import SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE


def translate_text(text: str, target_lang: str = DEFAULT_LANGUAGE) -> str:
    if target_lang not in SUPPORTED_LANGUAGES or target_lang == DEFAULT_LANGUAGE:
        return text
    # Integrate translation service here
    return text
