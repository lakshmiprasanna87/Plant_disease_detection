from modules.disease_detection.detection import predict_disease


def test_predict_disease_placeholder():
    assert callable(predict_disease)
