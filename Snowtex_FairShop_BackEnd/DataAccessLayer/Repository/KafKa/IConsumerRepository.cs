using BusinessDataModel.Kafka;
using System;
using System.Collections.Generic;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.KafKa
{
    public partial interface IConsumerRepository
    {
        Task<APIResponseModel> GetData(CustomModel objData);
    }
}
