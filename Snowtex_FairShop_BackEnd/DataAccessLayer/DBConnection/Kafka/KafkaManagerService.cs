
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;
using BusinessDataModel.Kafka;
using Nancy;
using Newtonsoft.Json;

namespace RepositoryLayer.DBConnection.Kafka
{
    public class KafkaManagerService
    {
        public static async Task<APIResponseModel> SendDataToKafka(string payloadObjStr, string targetFeature, string initial)
        {
            APIResponseModel kafkaResponse = new APIResponseModel() { IsSuccess = 10 };
            HttpClientHandler clientHandler = new HttpClientHandler();

            using (HttpClient client = new HttpClient(clientHandler))
            {
                ProducerModel kafkaObj = new ProducerModel()
                {
                    Payload = payloadObjStr,
                    InitiatingHost = initial,
                    TargetFeature = targetFeature
                };

                StringContent content = new StringContent(JsonConvert.SerializeObject(kafkaObj), Encoding.UTF8, "application/json");
                string endpoint = "http://192.168.15.5:5002/api/v1/producer/data";// live
                // string endpoint = "http://localhost:5059/api/v1/producer/data";// local
                try
                {
                    using (var Response = await client.PostAsync(endpoint, content))
                    {
                        if (Response.StatusCode == System.Net.HttpStatusCode.OK)
                        {
                            kafkaResponse = JsonConvert.DeserializeObject<APIResponseModel>(await Response.Content.ReadAsStringAsync());
                        }
                        else
                        {
                            kafkaResponse.ErrorMessage = "Failed";
                        }
                    }

                }
                catch (Exception ex)
                {
                    kafkaResponse.ErrorMessage = ex.Message;
                }
            }
            return kafkaResponse;
        }

    }
}
