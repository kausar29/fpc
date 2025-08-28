using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessDataModel.Entities.Security
{
    public class routeEntity
    {
        public int id { get; set; }
        public string path { get; set; }
        public bool exact { get; set; }
        public string name { get; set; }
        public string component { get; set; }
    }
}
