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
"__all_8d_8mts.html#a8d2f847284546da581419dd4327b5c98",
"__all_8d_8mts.html#a9e541d48dee5c10d9894b82a4b31aed5a9eb8d0099a25e125d692c536d075a28e",
"__all_8d_8mts.html#ab0e668ff2f4402c2bb2e96392a476f40",
"__all_8d_8mts.html#ac716010fdbdb8107c000d1721e83e7f7",
"__all_8d_8mts.html#ad9f6200a446000dd6b114a352665c64e",
"__all_8d_8mts.html#aebd09b926bc7a979d9cc81e6cfe1a573",
"__all_8d_8mts.html#afc6e90026099c08093d2dba767548f3ca57352c749ab6266701ed87613213e299",
"classAABBTreePolyline2.html#ae21b374ca7809fb1f2eb69399124d24d",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#a8b6ba77329d72b1476ff2ecea6a72fba",
"classAlphaShapeStats.html#a0cb6a48a340b42db1df1dbc6303ed4ef",
"classBSplineSurface.html#a080dc730df5941c0f52d71ef5f3e3496",
"classBitSet.html#a7803a7d9ba6e09b35a04cf3295843332",
"classBox1i64.html#a7fd375025317b2ca92ab0d8266a56351",
"classBox3i.html#ac12722bf21fdde8e73ae74a3da6f1e04",
"classBuffer__MR__Id__MR__SurfaceDistanceStartTag__MR__Id__MR__SurfaceDistanceStartTag.html#af46627fc7a24373fddf046915ca9800d",
"classCNCMachineSettings.html#a5fb94abd3c27b2867a6d08d6f437cdbe",
"classChangePointCloudPointsAction.html#af3f225ad27e665563904b106f4cb7030",
"classCircleObject.html#afee3092e49837ad165ae994ac7319956",
"classConeObject.html#a91762c55d186adb2b1972a9ad7f94914",
"classCutMeshParameters.html#aa18544fd4c6ba59a69cf7b6675e15e88",
"classDecimateSettings.html#a8de6ec658c0e9853b4d53e281a52a16b",
"classDistanceMap.html#aef0c7b8f52a09587014a84fdfec6ffe7",
"classDracoSaveOptions.html#ae315d08b438f3722cee219d9d04b88ec",
"classEdgePathsBuilderT__MR__MetricToAStarPenalty.html#a480a9250b411fae3eb94b18adbb71fb1",
"classEdges.html#ae5a3d1c4e083fe02bd9a6c7db87e9dcb",
"classFaceColors.html#af8af5fc302f9ad32fc5f5c13ff91fd83",
"classFastInSphereTesterSoS.html#ac3df872abc1cf3332739730ac553632e",
"classFeatures_1_1MeasureResult__BasicPart.html#a680fb9c5cdf4f5be929bf52f59c3ed68",
"classFillHoleNicelySettings.html#a0e460fead5e1ccd51db10ad83583fadd",
"classFixUndercuts_1_1FixParams.html#aa085163f9275dba3c26e519453a62890",
"classGraphEdgeBitSet.html#a1f77385b136d66e89797af8134262ffa",
"classHeap__float__MR__GraphVertId__std__greater__float.html#a00c7bef470fca309b21927c3712a13e2",
"classImage.html#a2f4070e1d7da09e270c91d0a9b936154",
"classLine2d.html#a5759b8f604dc77637b9757dc3b82b82c",
"classLineSegm3d.html",
"classMatrix2b.html",
"classMatrix4b.html#acb71fe04659082d1dad517102ab8d1fa",
"classMergeVolumePartSettings.html",
"classMeshBuilder_1_1Triangle.html",
"classMeshLoadSettings.html#aba94527ace12b2183c5f7b9ccb185217",
"classMeshOrPointsXf.html#ab270368560447c143460f17fd3d935c6",
"classMeshTopology.html#a0167902237df723468178e4466cbfa76",
"classMinMaxArg__float__MR__VertId.html#a7da214aa3446114251fea1bb782f166b",
"classNesting_1_1Nesting3mfParams.html#a049ac2b544de823877c6c52a689fbb16",
"classNoDefInit__MR__Id__MR__ICPElemtTag.html#a491b2ae0b888ec9e2e7345b155b6c02c",
"classNodeId.html#a0156df3b0e65baf34def5839ba55dfb5",
"classObject.html#a174d6a49a946bb4955d1dda5e8950fc8",
"classObjectDistanceMap.html#ac1082ce99fdc50604576ba51291116d0",
"classObjectLabel.html#a513aa01842a587f6b098c2b73ec48274",
"classObjectLinesHolder.html#a3ae1eab72b16de86b1f87686d95e2636",
"classObjectMesh.html#ac750fd38912b5042b8c0968a840f01a4",
"classObjectMeshMergeOptions.html#a07386d5c09cf4999eaaa2934cf651745",
"classObjectPointsHolder.html#ac7d278d8b42ae1086f181cfe8a3b0caf",
"classObjectVoxels.html#ad6f52ab34c2c92e1361ce8d3fc2f5763",
"classPartMapping.html#aa2a4ccda9927c65951460417efc2902c",
"classPlaneAccumulator.html#a63f4c2698d28fa12d027f8dc8776efc6",
"classPointCloudApproxRelaxParams.html#ad959b4e7ed74f892009bebf4bbf50ba6",
"classPointObject.html#ac701ad805c6a42d49d1240457f1ad008",
"classPointsSave_1_1CtmSavePointsOptions.html#afa4c154b21c57bfa21f13d318578ef4c",
"classPolylineToVolumeParams.html#a66b3b73a6233f986ed48a2d80a1d77ab",
"classPreciseVertCoords2.html",
"classRadiusMeasurementObject.html#ae2a6066ee5f391844fa4a206de9cbada",
"classRemeshSettings.html#ae73223c55de91131199eb7d2284137ba",
"classSegmPointd.html#abad29527c0874562eeae2a19293c4ddb",
"classSignedDistanceToMeshOptions.html#adf3c78faf26ac8e61f63a70065bbe48c",
"classSphereObject.html#a0ca7ace2dfcc26f9ba5a4027f73e0e4a",
"classSymMatrix2d.html#a565dc0153f38411b2c88439cbeca3fe5",
"classSymMatrix4b.html#ae9dad47373866b11452114e27e68a2d0",
"classTextureId.html#ac2c45fa1e294fda58410dc8befcbfdf4",
"classTriPointf.html#a231cd56a59749b645890eea69b3e82bc",
"classTwoLineSegmClosestPoints__float.html#a706bbc9aa60d11f4405c0ee1df3124c0",
"classUndirectedEdgeBMap.html#a8cc46fc5b3390b9a977c67727ad46f9c",
"classUndirectedEdgeScalars.html#ad735b52e8598e62828a3e9e99656be87",
"classVector2i.html#a5f3d514b92d7a5a09fdff45ebb3304e6",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f__MR__NodeId.html#a42c403b8fbec20a0e491832326a4f7b0",
"classVector__MR__BallPivotCandidate.html#ad1fdefb0b76e71d6f288643e1848eacb",
"classVector__MR__EdgeId__MR__VertId.html#a14b11f66f97e25f8e5f9ebfb269b9a98",
"classVector__MR__GraphVertId__MR__GraphVertId.html#a605279bb5f691b2fa4da5def5162cd09",
"classVector__MR__Id__MR__SurfaceDistanceStartTag__MR__VertId.html#ad3cad2e0c2890d0914641d8f09c1e112",
"classVector__MR__Nesting__MeshXf__MR__ObjId.html#a6cb853e1d659d691266bd597961aca11",
"classVector__MR__OneMeshContour.html#ad80b076b1729b25e28ea075240fcb1fe",
"classVector__MR__RegionId__MR__RegionId.html#a4509786e499a73409c868cbc0dab2dbd",
"classVector__MR__Vector2d__MR__VertId.html#a5151c20016d7c23f9b96ff429ffc460d",
"classVector__MR__Vector__MR__VarEdgeTri.html#a726967046a00120dacfb87ca3b76ec7f",
"classVector__MR__VertId__MR__EdgeId.html#ae47eb103c022f2da2a899ed086eac693",
"classVector__char__MR__VertId.html#a1014babd040d576666eb72e527e37d5a",
"classVector__int__MR__FaceId.html#a3d3c5b8df4621e1c4f4daf7af0a5d9a6",
"classVector__int__MR__VertId.html#a43e3d392e94b75d35c7a78a57083e047",
"classVector__std__pair__MR__EdgeId__MR__EdgeId.html#a79bbeb7fa39d8bda21c43b105545349b",
"classVert2RegionMap.html#a7f3f62416c781e971a3d584b4b40520c",
"classVertCoords2.html#aa8759e11373e28fee504ece72f0f5ea8",
"classViewportProperty__MR__Color.html#a778d119394617382091c473e8663a228",
"classVolumeToMeshByPartsSettings.html",
"classVoxelsLoad_1_1RasterFolderLoadSettings.html#a177612d74ab2f067838663dc286188b1",
"classWeightedShell_1_1ParametersRegions__Region.html#ac4dc3374d503f85d92dfac3a24d48ee5",
"classexpected__MR__LoadedObjectT__MR__ObjectMesh__std__string.html#a0255d40a9eb43315ec41c32466263322",
"classexpected__MR__UnionFind__MR__VertId__std__string.html#a461a9629a36d662e9903483b985a53ef",
"classexpected__std__vector__MR__EdgePoint__std__string.html#a15838dd8284bba0c93c75d8d67edbd19",
"classphmap_1_1phmap__flat__hash__map__MR__FaceId__MR__FaceId__phmap__Hash__MR__FaceId__phmap__Eqcd1762e4f4fc85da55270bd5198458b8.html#a597b233611ea28bdf965fa666a7cbbe2",
"classphmap_1_1phmap__flat__hash__map__MR__ObjId__MR__ObjId__phmap__Hash__MR__ObjId__phmap__Equal0606eab110832bdff11810799cbc95d1.html#a90bf2577d65e163f9c7b5c3996b233b1",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__UndirectedEdgeId__phmap__Hash__Mf83a2c048a46f31a8b7b154dcb0d3acc.html#a3b45979569b9f5c7b51c29ba18317b54",
"classphmap_1_1phmap__flat__hash__map__MR__VoxelId__MR__VoxelId__phmap__Hash__MR__VoxelId__phmap_2298a25ed13a386a646c88a970305c3d.html#a2a5188b5f8b4b17a33a8147862ba39f3",
"classstd__array__MR__Color__30.html#adbba040a6ec86c280e0a46596b976f7b",
"classstd__function__MR__Processing__from__const__MR__MeshProjectionResult__ref__MR__Ball3f__ref.html#a97c090c3f09cd2d9e3a0650610efd9e4",
"classstd__function__expected__void__std__string__from__const__std__string__ref__std__vector__char__rvalue__ref.html",
"classstd__function__void__from__MR__VertId.html#aba04f0d3730df2d044e1d43d8eed6d7a",
"classstd__optional__MR__ObjectComparableWithReference__ComparableProperty.html#a128f2d014221926dfcf039831a177563",
"classstd__optional__std__vector__MR__ObjVertId.html",
"classstd__pair__const__MR__PixelId__MR__PixelId.html#a7c6db28f4702ae79af1c35f1cbf69be8",
"classstd__shared__ptr__MR__AngleMeasurementObject.html#ac1bff87023fad129258c4641e8fe9be1",
"classstd__shared__ptr__MR__ChangeMeshPointsAction.html#a5dc483baa4ab53ebeae9f32d2ff98d20",
"classstd__shared__ptr__MR__ChangePointPointSelectionAction.html#af9b307ad4fc81c38845d0652f7584625",
"classstd__shared__ptr__MR__DistanceMap.html#a6fbc4f08336befce69e70208acd490be",
"classstd__shared__ptr__MR__Object.html#a3d4eb205a81a3d6145b5e3745f1d8f2f",
"classstd__shared__ptr__MR__PartialChangeMeshDataAction.html#a8dac4805d12b3133de1572c7aefe4c94",
"classstd__shared__ptr__const__MR__Mesh.html#a33707bf0b3c471fbdd0d4988b821cf84",
"classstd__variant__MR__Polynomial__double__0__MR__Polynomial__double__1__MR__Polynomial__double_355f2085f539f0809e9ed719c9982a1e.html#ab23a5310f9311c0158c0a3d02c2d77aa",
"classstd__vector__MR__AffineXf3f.html#a1e3625a5f67522ead7b893d0d56ebeae",
"classstd__vector__MR__CNCMachineSettings__RotationAxisName.html#aff2056acbe3598748843fe16dd93a81e",
"classstd__vector__MR__EdgePointPair.html#afa1a238904b5585a957ba9a01e952252",
"classstd__vector__MR__FeatureObjectSharedProperty.html#a4bf2637c26dd27befb173df87b1bda81",
"classstd__vector__MR__GraphEdgeId__MR__Allocator__MR__GraphEdgeId.html#ad60cb4e9af5e51682476cc4ffe49875b",
"classstd__vector__MR__Image.html#a8c16b5a3cb941d0acf0ab99be85022f2",
"classstd__vector__MR__MeshOrPointsXf__MR__Allocator__MR__MeshOrPointsXf.html#a5b32831811141264cf815f2bf300118a",
"classstd__vector__MR__NodeId__MR__Allocator__MR__NodeId.html#a28027d78638f953d546171b3fe39513e",
"classstd__vector__MR__PlanarTriangulation__IntersectionInfo.html#a9ff52a8f60728a0d87cd93003725cb55",
"classstd__vector__MR__SkyPatch.html#a56057d7b35292074180ee0c1a2739adf",
"classstd__vector__MR__UnorientedTriangle.html#a491362e91227f6318740bd2349acd1bf",
"classstd__vector__MR__Vector3f.html#ac01be80c2f0376aee7e4e384e3ad231c",
"classstd__vector__MR__VertId.html#ad17f3098050a59cb78bfc56cc8bba060",
"classstd__vector__char.html#af7bc4b5ddc06b3bec383be43aefccbcf",
"classstd__vector__int__MR__Allocator__int.html#a6b057c6f9d2188df491f2f0e093a64f3",
"classstd__vector__std__filesystem__path__MR__Allocator__std__filesystem__path.html#aabf874856dc9e57ab0429a1a9949d79c",
"classstd__vector__std__shared__ptr__MR__ObjectDistanceMap.html#aca30137fe47fbbace6c7667f6cb07304",
"classstd__vector__std__variant__MR__Sphere3f__MR__Features__Primitives__ConeSegment__MR__Features__Primitives__Plane.html#a7dd7dcd31afdd83d3e6144c7e8addade",
"classstd__vector__std__vector__MR__Vector3f.html#a698947ea7e60ab7b8fc21b9ac93cee4f",
"globals_func_f.html",
"index_8d_8mts.html#a1dd1b68d82bf91b2cba9d21fe2441093",
"index_8d_8mts.html#a3fda7d4679dab0c98332cb1d7a7360b0",
"index_8d_8mts.html#a6232cb3dd67df454e15b3c24a81fb89f",
"index_8d_8mts.html#a859a4ca9bbe67dbf6a9d7ca50f1a5d94",
"index_8d_8mts.html#aa75a8e35594ba94d7e3a2eb1e81a494b",
"index_8d_8mts.html#acebaff61dc9484012deeb31c2b58ec33",
"index_8d_8mts.html#af438025094c061e262ff04240ddd4443",
"namespaceLinesLoad.html#a8e1ef7b77dc81c124ef8b8ef0d291df0",
"namespaceMeshSave.html#a635ab70fe8d4cbf7407c84ae0e36f06e",
"namespaceVoxelsLoad.html#a27ea47cb171cc833d3b3d57796f8a317"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';