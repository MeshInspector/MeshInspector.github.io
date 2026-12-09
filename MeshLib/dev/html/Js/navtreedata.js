/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "MeshLib JavaScript Docs", "index.html", [
    [ "About", "../index.html", null ],
    [ "Live Demo", "^https://demo.meshlib.io/", null ],
    [ "Getting Started", "../InstallationGuide.html", [
      [ "Python", "../MeshLibPythonSetupGuide.html", null ],
      [ "C++", "../MeshLibCppSetupGuide.html", null ],
      [ "C#", "../MeshLibCSharpSetupGuide.html", null ],
      [ "C", "../MeshLibCSetupGuide.html", null ],
      [ "JavaScript", "../MeshLibJsSetupGuide.html", null ],
      [ "Rust", "../MeshLibRustSetupGuide.html", null ],
      [ "Java", "../MeshLibJavaSetupGuide.html", null ],
      [ "CMake", "../MeshLibCmakeSetupGuide.html", null ]
    ] ],
    [ "License", "../License.html", null ],
    [ "How to cite", "../Citation.html", null ],
    [ "Tutorials", "../Tutorials.html", [
      [ "Create First Plugin using C++", "../FirstPluginTutorial.html", null ],
      [ "Support Generator Tool using C++", "../SupportGeneratorTutorial.html", null ]
    ] ],
    [ "Examples", "../Examples.html", [
      [ "C++ Application Based on MeshLib", "../Examples.html#CppApplication", [
        [ "Application Based on MeshLib", "../BasedApplication.html", null ]
      ] ],
      [ "General Samples", "../Examples.html#GeneralExamples", [
        [ "Mesh Load and Save", "../ExampleMeshLoadSave.html", null ],
        [ "Export Raw Triangles", "../ExampleMeshExport.html", null ],
        [ "Mesh Modification", "../ExampleMeshModification.html", null ],
        [ "Mesh Boolean", "../ExampleMeshBoolean.html", null ],
        [ "Mesh Decimate", "../ExampleMeshDecimate.html", null ],
        [ "Mesh Offset", "../ExampleMeshOffset.html", null ],
        [ "Mesh Weighted Offset", "../ExampleMeshOffsetWeighted.html", null ],
        [ "Mesh Fill Hole", "../ExampleMeshFillHole.html", null ],
        [ "Mesh Stitch Holes", "../ExampleMeshStitchHole.html", null ],
        [ "Mesh Fix Degeneracies", "../ExampleMeshFixDegeneracies.html", null ],
        [ "Signed Distance", "../ExampleSignedDistance.html", null ],
        [ "Signed Distance Point To Mesh", "../ExampleSignedDistancePointToMesh.html", null ],
        [ "Signed Distances", "../ExampleSignedDistances.html", null ],
        [ "Global Registration", "../ExampleGlobalRegistration.html", null ],
        [ "Mesh ICP", "../ExampleMeshICP.html", null ],
        [ "Mesh Extrude", "../ExampleMeshExtrude.html", null ],
        [ "Mesh Free Form Deformation", "../ExampleFreeForm.html", null ],
        [ "Mesh Laplacian Deformation", "../ExampleLaplacian.html", null ],
        [ "Mesh Denoise", "../ExampleNoiseDenoise.html", null ],
        [ "Triangulation", "../ExampleTriangulation.html", null ],
        [ "Points to Mesh", "../ExamplePointsToMesh.html", null ],
        [ "Contour Triangulation", "../ExampleContourTriangulation.html", null ],
        [ "Terrain Triangulation", "../ExampleTerrainTriangulation.html", null ],
        [ "Fusion", "../ExampleFusion.html", null ],
        [ "Text to Mesh", "../ExampleMeshFromText.html", null ]
      ] ],
      [ "Collisions", "../Examples.html#Collisions", [
        [ "Detect Collisions", "../ExampleDetectCollisions.html", null ],
        [ "Detect Collisions Precise", "../ExampleDetectCollisionsPrecise.html", null ],
        [ "Detect Self-Intersections", "../ExampleDetectSelfIntersections.html", null ]
      ] ],
      [ "Python Specific Samples", "../Examples.html#PythonSpecificExamples", [
        [ "Viewer", "../ExampleViewer.html", null ],
        [ "Volume Rendering", "../ExampleViewerVolumeRender.html", null ],
        [ "Plotly Visualization", "../ExamplePlotly.html", null ],
        [ "Using Numpy", "../ExampleNumpy.html", null ],
        [ "Numpy Triangulation", "../ExampleNumpyTriangulation.html", null ],
        [ "Offset with Cuda", "../ExampleCudaOffset.html", null ],
        [ "Open Dicom Files", "../ExampleDicomFiles.html", null ]
      ] ]
    ] ],
    [ "Switching from Other Libraries", "../SwitchingFromOtherLibraries.html", null ],
    [ "Package Overview", "../PackageOverview.html", [
      [ "File Format Support", "../FileFormatSupport.html", null ],
      [ "Mesh Structure", "../MeshStructureOverview.html", null ],
      [ "Basic Math Types", "../BasicMathTypesOverview.html", null ],
      [ "Float vs Double", "../FloatVSDouble.html", null ],
      [ "Data Model Class Hierarchy", "../DataModel.html", null ],
      [ "Spaces and Transformations", "../SpacesHelp.html", null ],
      [ "How to use С++ Example Plugin", "../ExamplePluginOverview.html", null ],
      [ "State Plugins Overview", "../StatePluginsHelp.html", null ],
      [ "How to Add Plugin", "../HowtoAddPluginOverview.html", null ],
      [ "How to Connect a 3D Scanner", "../ScannerBackendGuide.html", null ],
      [ "Internationalization Guide", "../I18nGuide.html", null ]
    ] ],
    [ "API", "../APIPage.html", [
      [ "C++", "../Cpp/APICppPage.html", null ],
      [ "Python", "../Py/APIPyPage.html", null ],
      [ "C", "../C/APICPage.html", null ],
      [ "C#", "../Csharp/APICsharpPage.html", null ],
      [ "JavaScript", "APIJsPage.html", [
        [ "Namespace List", "namespaces.html", [
          [ "Namespace List", "namespaces.html", "namespaces_dup" ],
          [ "Namespace Members", "namespacemembers.html", [
            [ "All", "namespacemembers.html", "namespacemembers_dup" ],
            [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
            [ "Enumerations", "namespacemembers_enum.html", null ],
            [ "Enumerator", "namespacemembers_eval.html", null ]
          ] ]
        ] ],
        [ "Class List", "annotated.html", [
          [ "Class List", "annotated.html", "annotated_dup" ],
          [ "Class Index", "classes.html", null ],
          [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
          [ "Class Members", "functions.html", [
            [ "All", "functions.html", "functions_dup" ],
            [ "Functions", "functions_func.html", "functions_func" ],
            [ "Variables", "functions_vars.html", "functions_vars" ]
          ] ]
        ] ],
        [ "File List", "files.html", [
          [ "File List", "files.html", "files_dup" ],
          [ "File Members", "globals.html", [
            [ "All", "globals.html", "globals_dup" ],
            [ "Functions", "globals_func.html", "globals_func" ],
            [ "Enumerations", "globals_enum.html", null ],
            [ "Enumerator", "globals_eval.html", "globals_eval" ]
          ] ]
        ] ]
      ] ],
      [ "Rust", "../Rust/APIRustPage.html", null ],
      [ "Java", "../Java/APIJavaPage.html", null ]
    ] ],
    [ "Third-Party Dependencies", "../ThirdParty.html", null ]
  ] ]
];

var NAVTREEINDEX =
[
"../APIPage.html",
"__all_8d_8mts.html#a0aaa2ca9f0e16f29713208cff96951ae",
"__all_8d_8mts.html#a1f002c0a8490afb2f5dd692e7d9b922d",
"__all_8d_8mts.html#a2e8ff155af057c8af1a27e1bca08b08c",
"__all_8d_8mts.html#a400bd4d1343d3b7ccb4eae7f1aad2657",
"__all_8d_8mts.html#a521df8bb144411cdb370570a3d0a931d",
"__all_8d_8mts.html#a679df3114ec1de8b05c05b2544b72a1a",
"__all_8d_8mts.html#a7aeab29473f14985be95bb4d9bb13d82",
"__all_8d_8mts.html#a8d2baa7028fc1c8e27bc13816e23a5a2",
"__all_8d_8mts.html#a9e541d48dee5c10d9894b82a4b31aed5a25760d958eab3eb8b633eac18e9529c2",
"__all_8d_8mts.html#ab0e3788cd9b80ff454ea30d9c70e6960",
"__all_8d_8mts.html#ac6edc40b59d8f4a52bac8dbd47cab258",
"__all_8d_8mts.html#ad9ce96f166e91abfed40942a866fad27",
"__all_8d_8mts.html#aebab64a928ca1c9d39e45f75f5b404b0",
"__all_8d_8mts.html#afc6e90026099c08093d2dba767548f3ca54bb0a996f16f7c6af42b74acbb74543",
"classAABBTreePolyline2.html#ad3010a7926faa6e147c6199dbf42bd9f",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#a8a57e9759cc6541b166a003ce441ab8e",
"classAlphaShapeStats.html",
"classBSplineSurface.html",
"classBitSet.html#a774bdf15fedd1a3b53698eaa11d9b038",
"classBox1i64.html#a7db07eb185ea3b1a860865c559c2f296",
"classBox3i.html#ab49442b0ca87e39ce5bab92c0f9d9cef",
"classBuffer__MR__Id__MR__SurfaceDistanceStartTag__MR__Id__MR__SurfaceDistanceStartTag.html#aed1aeec5f85672df27c27e87a9e129a6",
"classCNCMachineSettings.html#a594372fcbbc5fd9f82874141bef5c51d",
"classChangePointCloudPointsAction.html#af1d3c4fc37b0fe8fb3e33440bfd8c117",
"classCircleObject.html#afe5c4fb1cca856d5dcf8f5a63abc43d5",
"classConeObject.html#a8ecb85aa3e773dfcd44dd7a7622c565a",
"classCutMeshParameters.html#a7a6b45f94b966796f1f8e04136db0b4d",
"classDecimateSettings.html#a893c8a02aca883fdc3c1b27d3745866c",
"classDistanceMap.html#ae40c2b47390168dde1b3804cc7f3178c",
"classDracoSaveOptions.html#acab5c4b56ef69eb0c0624de7f4a8d9e9",
"classEdgePathsBuilderT__MR__MetricToAStarPenalty.html#a41baa9f218f648f4f4239e0bb32cf1d5",
"classEdges.html#ae3c9de53cba34c3388839ec98380c0ca",
"classFaceColors.html#af0b6fa67dd21a56130403d989b7e6e91",
"classFastInSphereTesterSoS.html#abf546d27cdfc1f916ab6d6cda47d2aec",
"classFeatures_1_1MeasureResult__BasicPart.html#a560cf7b457b9c50880e7484b30aa0f25",
"classFillHoleNicelySettings.html#a083c23446dad2aa0d5c69f4a9dabf9d0",
"classFixUndercuts_1_1FixParams.html#aa085163f9275dba3c26e519453a62890",
"classGraphEdgeBitSet.html#a1d8cdaa716db262553d1e12c4185e999",
"classHeap__float__MR__GraphVertId__std__greater__float.html",
"classImage.html#a1cb7315f47d1df616bd983521f6e49cd",
"classLine2d.html#a5536fd81fc5cc488d3975b0671ed1e01",
"classLineSegm2f.html#afe471d39a3da30528d077652801f563b",
"classMarkedContour3f.html#afcf3f9168102ca631bc0e3884ddfe0c3",
"classMatrix4b.html#ab66c1fe8d6652cbf9145f4ef7711fcac",
"classMeasurementObject.html#affbce086869b02eec25f5e4caba466fb",
"classMeshBuilder_1_1Triangle.html",
"classMeshLoadSettings.html#ab07d5613c760fca8f8b4b9498e86540a",
"classMeshOrPointsXf.html#a9efa03c61f4db2531dc9c293ce59f7d6",
"classMeshTopology.html",
"classMinMaxArg__float__MR__VertId.html#a53145cad37624ecd86a534663c2d8aa9",
"classNesting_1_1Nesting3mfParams.html#a049ac2b544de823877c6c52a689fbb16",
"classNoDefInit__MR__Id__MR__ICPElemtTag.html#a2ed79aaf718c85fb4938fe081e9dc9c7",
"classNodeId.html",
"classObject.html#a16b05ac7455741be3b3d728ed0c6c4aa",
"classObjectDistanceMap.html#abf51ea62e4e44a97e16e3dfbd278dd96",
"classObjectLabel.html#a4e5a6e589303b33ecde8c7816d49394d",
"classObjectLinesHolder.html#a3a4200d095d9aef3d52816496f123e3d",
"classObjectMesh.html#ac710b75b7fa5dc9c5bec4d7accc67418",
"classObjectMeshMergeOptions.html",
"classObjectPointsHolder.html#ac7c901b11b708770f2141708c8c0307c",
"classObjectVoxels.html#ad66a75add861f81fb8c399be04590e15",
"classPartMapping.html#aa0693e2d66c3456fc0987b0a9720b669",
"classPlaneAccumulator.html#a5a1bfeaa3a3c4cf506789fe03e341070",
"classPointCloudApproxRelaxParams.html#aaf26e7adf2c92edfbe4a510320c6ab1f",
"classPointObject.html#ac197cc17b46dd930fdbe54b75fade248",
"classPointsSave_1_1CtmSavePointsOptions.html#aec93c717c60eb97c8b7e0c3b47e4f335",
"classPolylineToVolumeParams.html#a666ef05354c2e48688295c004d836389",
"classPreciseVertCoords.html#acbd00149b73adf550eae10fe74a8177b",
"classRadiusMeasurementObject.html#adc6acf8aca22b4008538f9d0e4fc9488",
"classRemeshSettings.html#adf4bd95fff7365d5d8ecfe00eed7fefd",
"classSegmPointd.html#aaf809bccb31854590478ea92ed2f567e",
"classSignedDistanceToMeshOptions.html#ad85b8e1f92fea21ac7749070bc2014d2",
"classSphereObject.html#a0c6190d9fec4e3bdc48344fadae4d1de",
"classSymMatrix2d.html#a433e88016b9f07f84c5956db1a0414b9",
"classSymMatrix4b.html#ad9470c9ebb4b61d4216ccab98771f22d",
"classTextureId.html#aba2f358b4ad44df485cc00b35e57836e",
"classTriPointf.html",
"classTwoLineSegmClosestPoints__float.html#a1735f3cd535d510f6d6dd66408b4f65d",
"classUndirectedEdgeBMap.html",
"classUndirectedEdgeScalars.html#ad214358b5c136ec808dbf7c873fc7190",
"classVector2i.html#a3f7a56b468a864fabef9f15e6a85a256",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f__MR__NodeId.html#a3ece45d365d021621b8846b120afa958",
"classVector__MR__BallPivotCandidate.html#ad04385264dce72b32846a092a06b735b",
"classVector__MR__EdgeId__MR__VertId.html#a0e227feea8580df2ca59e3d3276c1f93",
"classVector__MR__GraphVertId__MR__GraphVertId.html#a5f4d61277fe2371045916d214d930123",
"classVector__MR__Id__MR__SurfaceDistanceStartTag__MR__VertId.html#acb829493d5f296dd54534b760c517c4f",
"classVector__MR__Nesting__MeshXf__MR__ObjId.html#a595e439e108c77732e6eb62576538edf",
"classVector__MR__OneMeshContour.html#ad64057ea5a60ee2f51c4c6e07cf10704",
"classVector__MR__RegionId__MR__RegionId.html#a40c26a83e16b281b6e99defd6f399051",
"classVector__MR__Vector2d__MR__VertId.html#a50d0c2f16cf495cb01b35023dfdb4f03",
"classVector__MR__Vector__MR__VarEdgeTri.html#a70f945d5bfc2e51d562c82b65db8e4d5",
"classVector__MR__VertId__MR__EdgeId.html#ae09251c8cee2f87d9d66234ac265faf3",
"classVector__char__MR__VertId.html#a0bcaa301985a9cbea7100d38cd1f276e",
"classVector__int__MR__FaceId.html#a3807018bacae130bd988766a6043be0c",
"classVector__int__MR__VertId.html#a31940b94c6fe8aa59c1eccc1528abc36",
"classVector__std__pair__MR__EdgeId__MR__EdgeId.html#a75efd4f52d6f3aef2a60308dc0ddbcf6",
"classVert2RegionMap.html#a7c2c8bfa27723e2945cf41567771ab87",
"classVertCoords2.html#aa61e35f2270de4f12d8420a2b8cbd9ba",
"classViewportProperty__MR__Color.html#a3c4c8f373003e211dfe387539ccbb92b",
"classVolumeSegmenter.html#ae6dad87b3b5a6fe153828bd0168a04fe",
"classVoxelsLoad_1_1RasterFolderLoadSettings.html",
"classWeightedShell_1_1ParametersRegions__Region.html#ac4dc3374d503f85d92dfac3a24d48ee5",
"classexpected__MR__LoadedObjectT__MR__ObjectMesh__std__string.html",
"classexpected__MR__UnionFind__MR__VertId__std__string.html#a18edac1f7ededd78fc85c08db9084c94",
"classexpected__std__vector__MR__EdgePoint__std__string.html#a128f9fb5e493acd4b09a6888ded7fb4c",
"classphmap_1_1phmap__flat__hash__map__MR__FaceId__MR__FaceId__phmap__Hash__MR__FaceId__phmap__Eqcd1762e4f4fc85da55270bd5198458b8.html#a597b233611ea28bdf965fa666a7cbbe2",
"classphmap_1_1phmap__flat__hash__map__MR__ObjId__MR__ObjId__phmap__Hash__MR__ObjId__phmap__Equal0606eab110832bdff11810799cbc95d1.html#a90bf2577d65e163f9c7b5c3996b233b1",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__UndirectedEdgeId__phmap__Hash__Mf83a2c048a46f31a8b7b154dcb0d3acc.html#a3b45979569b9f5c7b51c29ba18317b54",
"classphmap_1_1phmap__flat__hash__map__MR__VoxelId__MR__VoxelId__phmap__Hash__MR__VoxelId__phmap_2298a25ed13a386a646c88a970305c3d.html#a2a5188b5f8b4b17a33a8147862ba39f3",
"classstd__array__MR__Color__30.html#a9daffa4dfa31cfc20d7f237256ca2de5",
"classstd__function__MR__Processing__from__const__MR__MeshProjectionResult__ref__MR__Ball3f__ref.html#a97394c384491d68f5827a7194d4f5b88",
"classstd__function__expected__void__std__string__from__const__MR__SimpleVolumeMinMax__ref__int.html#ae4bda6a11f7cda6d4e1f3af41cb9298b",
"classstd__function__void__from__MR__VertId.html#a73b8e5b57f63005a9663844a275c37d6",
"classstd__optional__MR__ObjectComparableWithReference__ComparableProperty.html",
"classstd__optional__std__variant__MR__Sphere3f__MR__Features__Primitives__ConeSegment__MR__Features__Primitives__Plane.html#ac905a305870d175e5799e13b7e818f0b",
"classstd__pair__const__MR__PixelId__MR__PixelId.html#a75ffacfbe1c447b379c37a05d68db73c",
"classstd__shared__ptr__MR__AngleMeasurementObject.html#ac1ab438624ebc949721832f9012b8f57",
"classstd__shared__ptr__MR__ChangeMeshPointsAction.html#a4ea7f5dbe98266e1c41e6cc7e9e0e3aa",
"classstd__shared__ptr__MR__ChangePointPointSelectionAction.html#ad392123e81115f8edbb5c81f14644799",
"classstd__shared__ptr__MR__DistanceMap.html#a46040b8bc7114ca4455afe73d60ad0e0",
"classstd__shared__ptr__MR__Object.html#a2f6c3ac36c063b4eb17df2b7e0ccbf75",
"classstd__shared__ptr__MR__PartialChangeMeshDataAction.html#a8a72aacc4039a6f1976954dc3192349e",
"classstd__shared__ptr__const__MR__Mesh.html#a13caa999dd720415498faeced23de8fa",
"classstd__variant__MR__Polynomial__double__0__MR__Polynomial__double__1__MR__Polynomial__double_355f2085f539f0809e9ed719c9982a1e.html#aad53fbb84c8b15abe0c84d301c0521c7",
"classstd__vector__MR__AffineXf3f.html#a1cad0c7e7e5f6c27518b503e769e9d19",
"classstd__vector__MR__CNCMachineSettings__RotationAxisName.html#aef770f9adac7904add1aa18eabbcb03e",
"classstd__vector__MR__EdgePointPair.html#af4e9c3adf4b143771307b5e65d631200",
"classstd__vector__MR__FeatureObjectSharedProperty.html#a42ab5764ca50539356c48182b5560350",
"classstd__vector__MR__GraphEdgeId__MR__Allocator__MR__GraphEdgeId.html#ad461e81a101c1cbb1ed85ade33681215",
"classstd__vector__MR__Image.html#a7e08ef3528269f50ccaf7c106166cf10",
"classstd__vector__MR__MeshOrPointsXf__MR__Allocator__MR__MeshOrPointsXf.html#a4f4c6720cc208eb980b3e61db98a24d4",
"classstd__vector__MR__NodeId__MR__Allocator__MR__NodeId.html#a17e8d604d0930a226e8e43d354c3df94",
"classstd__vector__MR__PlanarTriangulation__IntersectionInfo.html#a976bf5feed7e52e04e6cbc66a7edf296",
"classstd__vector__MR__SkyPatch.html#a4cdfea40ad38a227d53b676aaa0eb7be",
"classstd__vector__MR__UnorientedTriangle.html#a47a464e3bfae8e21deeafe93335c74b9",
"classstd__vector__MR__Vector3f.html#ab46b585955448e061f04b5bcc5e6d284",
"classstd__vector__MR__VertId.html#aca920cd06cccd702a3467318635eb13d",
"classstd__vector__char.html#af4f5244096b4ef154836450b46e54f27",
"classstd__vector__int__MR__Allocator__int.html#a5c4746d98ead41ccd12bed92b3b48ea7",
"classstd__vector__std__filesystem__path__MR__Allocator__std__filesystem__path.html#aa76de61fef1e3e483e49a9949ca25ca1",
"classstd__vector__std__shared__ptr__MR__ObjectDistanceMap.html#ac4fc70767e1b966398a09576f3b95b0d",
"classstd__vector__std__variant__MR__Sphere3f__MR__Features__Primitives__ConeSegment__MR__Features__Primitives__Plane.html#a797268eea3014a513301a375478e4993",
"classstd__vector__std__vector__MR__Vector3f.html#a648c4623ff5e0ed0ba7c68a549d98a5f",
"globals_func_e.html",
"index_8d_8mts.html#a1d57c0f9d3234b6891bb2c6aa6abadf1",
"index_8d_8mts.html#a3fc06e39e3d681b9c5e299732d618c0a",
"index_8d_8mts.html#a620a681fa9da2d7070e7b7b6bc42ac36",
"index_8d_8mts.html#a85949216ef53c0da1870b26c04bfa162",
"index_8d_8mts.html#aa715f0f37c52b043ba1197b4c3ac260d",
"index_8d_8mts.html#aceb5782b5e57b94e1aa34e978591fe69",
"index_8d_8mts.html#af412d224b95837a29835798a04fc403d",
"namespaceLinesLoad.html#a86b104b77c42cd41cbdde3cd65cecd81",
"namespaceMeshSave.html#a60f82b0be734f6bdb887c55fda6c5555",
"namespaceVoxelsLoad.html#a265053944cf0a4362a605dd60b9315c9"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';