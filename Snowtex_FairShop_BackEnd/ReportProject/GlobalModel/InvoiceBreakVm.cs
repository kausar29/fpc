using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace ReportProject.GlobalModel
{
    public class InvoiceBreakVm
    {
        public int Id { get; set; }
        public DateTime FromDate { get; set; }
        public DateTime ToDate { get; set; }
    }
}