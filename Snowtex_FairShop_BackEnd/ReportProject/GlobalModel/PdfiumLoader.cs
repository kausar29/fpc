using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Runtime.InteropServices;
using System.Web;

namespace ReportProject.GlobalModel
{
    public static class PdfiumLoader
    {
        [DllImport("kernel32", SetLastError = true, CharSet = CharSet.Unicode)]
        private static extern bool SetDllDirectory(string lpPathName);

        public static void LoadPdfium()
        {
            string path = IntPtr.Size == 8
                ? Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "x64")
                : Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "x86");

            if (!SetDllDirectory(path))
            {
                throw new System.ComponentModel.Win32Exception();
            }
        }
    }
}