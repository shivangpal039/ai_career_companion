import axios from "axios";

export const predictATS = async (req, res) => {

    try {

        const response = await axios.post(
            "http://127.0.0.1:8001/ats/predict",
            req.body
        );

        return res.status(200).json({

            success: true,

            data: response.data.data

        });

    } catch (error) {

        console.error(
            "ATS ERROR:",
            error.response?.data ||
            error.message
        );

        return res.status(500).json({

            success: false,

            message: "Failed to calculate ATS score"

        });
    }
};