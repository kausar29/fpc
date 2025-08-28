using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Kafka
{
    public class CustomModel
    {
        public string TargetFeature { get; set; }
        public string RoutingHost { get; set; }
        public string InitiatingHost { get; set; }
        public string Payload { get; set; }

    }
}
