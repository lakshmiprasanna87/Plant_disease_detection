from modules.translation.translator import translate_text


def test_translate_default():
    assert translate_text("Hello", "en") == "Hello"
