using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;
using System.Web;

namespace ReportProject.FairShopManagement
{
    public class CommnFiles
    {
        public int ResetInvoiceNumber(string invoiceNo)
        {
            // return string.IsNullOrEmpty(invoiceNo) || invoiceNo=="null" ? 0 : Convert.ToInt32(Regex.Match(invoiceNo, "\\d+").Value);

            if (string.IsNullOrEmpty(invoiceNo) || invoiceNo == "null")
            {
                return 0;
            }
            string lastFour = invoiceNo.Length >= 4
                ? invoiceNo.Substring(invoiceNo.Length - 4)
                : invoiceNo;

            int result;
            return int.TryParse(lastFour, out result) ? result : 0; 

        }
    }
}