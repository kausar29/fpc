using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Kafka
{
    public class APIResponseModel
    {
        public int IsSuccess { get; set; } = 0;
        public object ModelData { get; set; }
        public string ErrorCode { get; set; }
        public string ErrorMessage { get; set; }
    }
}
