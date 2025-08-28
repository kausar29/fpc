using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Kafka
{
    public class ProducerModel
    {
        public string Payload { get; set; }
        public string InitiatingHost { get; set; }

        public string TargetFeature { get; set; }

        public string ProduceTime { get; set; }
        public string RequestId { get; set; }

    }
}
